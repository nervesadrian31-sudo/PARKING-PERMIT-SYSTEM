using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ValleyHighParkingBackend.Data;
using ValleyHighParkingBackend.Dtos;
using ValleyHighParkingBackend.Models;
using ValleyHighParkingBackend.Services;

namespace ValleyHighParkingBackend.Controllers;

[ApiController]
[Route("api/admin")]
[Authorize(Roles = "Admin")]
public class AdminController(AppDbContext db, ISmsService sms) : ControllerBase
{
    [HttpGet("dashboard")]
    public async Task<IActionResult> Dashboard()
    {
        var result = new {
            totalStudents = await db.Users.CountAsync(x => x.Role == "Student"),
            totalRegistrations = await db.Registrations.CountAsync(),
            pendingRegistrations = await db.Registrations.CountAsync(x => x.Status == "Pending"),
            approvedRegistrations = await db.Registrations.CountAsync(x => x.Status == "Approved"),
            pendingPayments = await db.Payments.CountAsync(x => x.Status == "Pending"),
            verifiedPayments = await db.Payments.CountAsync(x => x.Status == "Verified"),
            activePermits = await db.Permits.CountAsync(x => x.Status == "Active"),
            verifiedPaymentAmount = await db.Payments.Where(x => x.Status == "Verified").SumAsync(x => (decimal?)x.Amount) ?? 0
        };
        return Ok(result);
    }

    [HttpGet("students")]
    public async Task<IActionResult> Students() =>
        Ok(await db.Users.Where(x => x.Role == "Student")
            .Select(x => new { x.Id, x.FullName, x.Email, x.ContactNumber, x.GradeOrSection, x.CreatedAt })
            .OrderBy(x => x.FullName).ToListAsync());

    [HttpPost("sms")]
    public async Task<IActionResult> SendSms(SmsRequest request)
    {
        var student = await db.Users.FindAsync(request.StudentId);
        if (student is null || student.Role != "Student") return NotFound();
        if (string.IsNullOrWhiteSpace(student.ContactNumber))
            return BadRequest(new { message = "Student has no contact number." });

        var sent = await sms.SendAsync(student.ContactNumber, request.Message);
        var record = new SmsNotification {
            StudentId = student.Id, PhoneNumber = student.ContactNumber,
            Message = request.Message, Status = sent ? "Sent" : "Failed"
        };
        db.Notifications.Add(record);
        await db.SaveChangesAsync();
        return Ok(record);
    }

    [HttpGet("notifications")]
    public async Task<IActionResult> Notifications() =>
        Ok(await db.Notifications.Include(x => x.Student)
            .OrderByDescending(x => x.CreatedAt).ToListAsync());

    [HttpGet("settings")]
    public async Task<IActionResult> Settings() => Ok(await db.Settings.ToListAsync());

    [HttpPut("settings")]
    public async Task<IActionResult> SaveSetting(SettingRequest request)
    {
        var setting = await db.Settings.SingleOrDefaultAsync(x => x.Key == request.Key);
        if (setting is null) {
            setting = new SchoolSetting { Key = request.Key, Value = request.Value };
            db.Settings.Add(setting);
        } else {
            setting.Value = request.Value;
            setting.UpdatedAt = DateTime.UtcNow;
        }
        await db.SaveChangesAsync();
        return Ok(setting);
    }
}
