using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ValleyHighParkingBackend.Data;
using ValleyHighParkingBackend.Models;
using ValleyHighParkingBackend.Services;

namespace ValleyHighParkingBackend.Controllers;

[ApiController]
[Route("api/notifications")]
[Authorize(Roles = "Admin")]
public class NotificationsController(
    AppDbContext db,
    ISmsService smsService
) : ControllerBase
{
    // GET: api/notifications
    [HttpGet]
    public async Task<IActionResult> GetNotifications()
    {
        var notifications = await db.Notifications
            .AsNoTracking()
            .Include(x => x.Student)
            .OrderByDescending(x => x.CreatedAt)
            .Select(x => new
            {
                x.Id,
                x.StudentId,
                StudentName = x.Student!.FullName,
                x.PhoneNumber,
                x.Message,
                x.Status,
                x.CreatedAt
            })
            .ToListAsync();

        return Ok(notifications);
    }

    // GET: api/notifications/students
    [HttpGet("students")]
    public async Task<IActionResult> GetStudents()
    {
        var students = await db.Users
            .AsNoTracking()
            .Where(x => x.Role == "Student")
            .OrderBy(x => x.FullName)
            .Select(x => new
            {
                x.Id,
                x.FullName,
                x.ContactNumber
            })
            .ToListAsync();

        return Ok(students);
    }

    // POST: api/notifications
    [HttpPost]
    public async Task<IActionResult> CreateNotification(
        [FromBody] CreateNotificationRequest request)
    {
        if (request.StudentId <= 0)
            return BadRequest(new { message = "Please select a student." });

        if (string.IsNullOrWhiteSpace(request.Message))
            return BadRequest(new { message = "Message is required." });

        if (request.Message.Length > 500)
            return BadRequest(new { message = "Message cannot exceed 500 characters." });

        var student = await db.Users.FirstOrDefaultAsync(
            x => x.Id == request.StudentId && x.Role == "Student");

        if (student == null)
            return NotFound(new { message = "Student not found." });

        if (string.IsNullOrWhiteSpace(student.ContactNumber))
            return BadRequest(new { message = "This student has no registered contact number." });

        var notification = new SmsNotification
        {
            StudentId = student.Id,
            PhoneNumber = student.ContactNumber,
            Message = request.Message.Trim(),
            Status = "Queued",
            CreatedAt = DateTime.UtcNow
        };

        db.Notifications.Add(notification);
        await db.SaveChangesAsync();

        try
        {
            var sent = await smsService.SendAsync(
                notification.PhoneNumber,
                notification.Message);

            notification.Status = sent ? "Sent" : "Failed";
        }
        catch (Exception)
        {
            notification.Status = "Failed";
        }

        await db.SaveChangesAsync();

        return Ok(new
        {
            message = notification.Status == "Sent"
                ? "Notification processed successfully."
                : "Notification could not be sent.",
            notification = new
            {
                notification.Id,
                notification.StudentId,
                StudentName = student.FullName,
                notification.PhoneNumber,
                notification.Message,
                notification.Status,
                notification.CreatedAt
            }
        });
    }
}

public class CreateNotificationRequest
{
    public int StudentId { get; set; }
    public string Message { get; set; } = "";
}