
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
    IConfiguration configuration) : ControllerBase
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
    public async Task<IActionResult> ForgotPassword(ForgotPasswordRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email))
        {
            return BadRequest(new { message = "Email is required." });
        }

        var email = request.Email.Trim().ToLowerInvariant();

        var user = await db.Users
            .SingleOrDefaultAsync(x => x.Email == email);

        // Use the same response whether the account exists or not.
        if (user is null)
        {
            return Ok(new
            {
                message = "If an account exists, a reset code will be sent."
            });
        }

        // Invalidate previous unused codes.
        var previousCodes = await db.PasswordResetCodes
            .Where(x => x.UserId == user.Id && !x.IsUsed)
            .ToListAsync();

        foreach (var previous in previousCodes)
        {
            previous.IsUsed = true;
        }

        // Generate a secure six-digit code.
        var code = RandomNumberGenerator
            .GetInt32(100000, 1000000)
            .ToString();

        var codeHash = Convert.ToHexString(
            SHA256.HashData(Encoding.UTF8.GetBytes(code)));

        var resetCode = new PasswordResetCode
        {
            UserId = user.Id,
            CodeHash = codeHash,
            ExpiresAt = DateTime.UtcNow.AddMinutes(10),
            IsUsed = false
        };

        db.PasswordResetCodes.Add(resetCode);
        await db.SaveChangesAsync();

        try
        {
            var emailSettings = configuration.GetSection("EmailSettings");

            var host = emailSettings["Host"];
            var portText = emailSettings["Port"];
            var senderEmail = emailSettings["SenderEmail"];
            var senderPassword = emailSettings["SenderPassword"];
            var senderName = emailSettings["SenderName"] ?? "Valley High Academy";

            if (string.IsNullOrWhiteSpace(host) ||
                !int.TryParse(portText, out var port) ||
                string.IsNullOrWhiteSpace(senderEmail) ||
                string.IsNullOrWhiteSpace(senderPassword))
            {
                throw new InvalidOperationException(
                    "Email settings are not configured.");
            }

            using var message = new MailMessage();

            message.From = new MailAddress(senderEmail, senderName);
            message.To.Add(user.Email);
            message.Subject = "Valley High Academy - Password Reset Code";
            message.Body = $"""
                Hello {user.FullName},

                We received a request to reset your account password.

                Your verification code is: {code}

                This code expires in 10 minutes and can only be used once.

                If you did not request this, you can ignore this email.

                Valley High Academy, Inc.
                """;

            using var smtp = new SmtpClient(host, port);

            smtp.EnableSsl = true;
            smtp.Credentials = new NetworkCredential(
                senderEmail,
                senderPassword);

            await smtp.SendMailAsync(message);
        }
        catch
        {
            resetCode.IsUsed = true;
            await db.SaveChangesAsync();

            return StatusCode(500, new
            {
                message = "Unable to send the reset email. Please try again later."
            });
        }

        return Ok(new
        {
            message = "If an account exists, a reset code will be sent."
        });
    }

    // RESET PASSWORD
    [HttpPost("reset-password")]
    public async Task<IActionResult> ResetPassword(ResetPasswordRequest request)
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

        // Update password using the same BCrypt method as registration.
        user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(
            request.NewPassword);

        // Make the code unusable after a successful reset.
        resetCode.IsUsed = true;

        await db.SaveChangesAsync();

        return Ok(new
        {
            message = "Password reset successfully. You can now log in."
        });
    }
}
