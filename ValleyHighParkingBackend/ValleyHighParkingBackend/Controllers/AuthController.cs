
using System.Net;
using System.Net.Mail;
using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ValleyHighParkingBackend.Data;
using ValleyHighParkingBackend.Dtos;
using ValleyHighParkingBackend.Models;
using ValleyHighParkingBackend.Services;

namespace ValleyHighParkingBackend.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(
    AppDbContext db,
    JwtService jwt,
    IEmailService emailService,
    ILogger<AuthController> logger) : ControllerBase
{
    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.FullName) ||
            string.IsNullOrWhiteSpace(request.Email) ||
            string.IsNullOrWhiteSpace(request.Password) ||
            request.Password.Length < 8)
        {
            return BadRequest(new
            {
                message = "Name, email, and a password of at least 8 characters are required."
            });
        }

        var email = request.Email.Trim().ToLowerInvariant();

        if (await db.Users.AnyAsync(x => x.Email == email))
        {
            return Conflict(new
            {
                message = "Email is already registered."
            });
        }

        var user = new User
        {
            FullName = request.FullName.Trim(),
            Email = email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
            ContactNumber = request.ContactNumber,
            GradeOrSection = request.GradeOrSection,
            Role = "Student"
        };

        db.Users.Add(user);
        await db.SaveChangesAsync();

        return Ok(new
        {
            message = "Account created successfully.",
            userId = user.Id
        });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email) ||
            string.IsNullOrWhiteSpace(request.Password))
        {
            return BadRequest(new
            {
                message = "Email and password are required."
            });
        }

        var email = request.Email.Trim().ToLowerInvariant();

        var user = await db.Users
            .SingleOrDefaultAsync(x => x.Email == email);

        if (user is null ||
            !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
        {
            return Unauthorized(new
            {
                message = "Invalid email or password."
            });
        }

        var token = jwt.CreateToken(user);

        return Ok(new
        {
            token = token,
            user = new
            {
                id = user.Id,
                fullName = user.FullName,
                email = user.Email,
                role = user.Role,
                contactNumber = user.ContactNumber
            }
        });
    }

    // FORGOT PASSWORD
    [HttpPost("forgot-password")]
public async Task<IActionResult> ForgotPassword(
    ForgotPasswordRequest request)
{
    // 1. Validate email
    if (string.IsNullOrWhiteSpace(request.Email))
        return BadRequest(new { message = "Email is required." });

    // 2. Find user
    var email = request.Email.Trim().ToLowerInvariant();
    var user = await db.Users.SingleOrDefaultAsync(x => x.Email == email);

    if (user is null)
        return Ok(new { message = "If an account exists, a reset code will be sent." });

    // 3. Generate code
    var code = RandomNumberGenerator.GetInt32(100000, 1000000).ToString();

    var codeHash = Convert.ToHexString(
        SHA256.HashData(Encoding.UTF8.GetBytes(code)));

    // 4. Save reset code
    var resetCode = new PasswordResetCode
    {
        UserId = user.Id,
        CodeHash = codeHash,
        ExpiresAt = DateTime.UtcNow.AddMinutes(10),
        IsUsed = false
    };

    db.PasswordResetCodes.Add(resetCode);
    await db.SaveChangesAsync();

    // 5. SEND EMAIL - PASTE YOUR TRY-CATCH HERE
    try
    {
        var body = $"""
            <h2>Valley High Academy, Inc.</h2>
            <p>Hello {System.Net.WebUtility.HtmlEncode(user.FullName)},</p>
            <p>Your password reset code is:</p>
            <h2>{code}</h2>
            <p>This code expires in 10 minutes.</p>
            """;

        await emailService.SendAsync(
            user.Email,
            "Valley High Academy - Password Reset Code",
            body
        );
    }
    catch (Exception ex)
    {
        Console.WriteLine(ex.ToString());

        logger.LogError(ex, "Failed to send password reset email.");

        resetCode.IsUsed = true;
        await db.SaveChangesAsync();

        return StatusCode(500, new
        {
            message = "Unable to send the reset email. Please try again later."
        });
    }

    // 6. Return success
    return Ok(new
    {
        message = "If an account exists, a reset code will be sent."
    });
}

    // RESET PASSWORD
    [HttpPost("reset-password")]
    public async Task<IActionResult> ResetPassword(
        ResetPasswordRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email) ||
            string.IsNullOrWhiteSpace(request.Code) ||
            string.IsNullOrWhiteSpace(request.NewPassword))
        {
            return BadRequest(new
            {
                message = "Email, verification code, and new password are required."
            });
        }

        if (request.NewPassword.Length < 8)
        {
            return BadRequest(new
            {
                message = "Password must contain at least 8 characters."
            });
        }

        var email = request.Email.Trim().ToLowerInvariant();

        var user = await db.Users
            .SingleOrDefaultAsync(x => x.Email == email);

        if (user is null)
        {
            return BadRequest(new
            {
                message = "Invalid or expired verification code."
            });
        }

        var submittedHash = Convert.ToHexString(
            SHA256.HashData(
                Encoding.UTF8.GetBytes(request.Code.Trim())));

        var resetCode = await db.PasswordResetCodes
            .Where(x => x.UserId == user.Id && !x.IsUsed)
            .OrderByDescending(x => x.ExpiresAt)
            .FirstOrDefaultAsync();

        if (resetCode is null ||
            resetCode.ExpiresAt <= DateTime.UtcNow ||
            !CryptographicOperations.FixedTimeEquals(
                Convert.FromHexString(resetCode.CodeHash),
                Convert.FromHexString(submittedHash)))
        {
            return BadRequest(new
            {
                message = "Invalid or expired verification code."
            });
        }

        user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(
            request.NewPassword);

        resetCode.IsUsed = true;

        await db.SaveChangesAsync();

        return Ok(new
        {
            message = "Password reset successfully. You can now log in."
        });
    }
}
