using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ValleyHighParkingBackend.Data;
using ValleyHighParkingBackend.Dtos;
using ValleyHighParkingBackend.Models;
using ValleyHighParkingBackend.Services;

namespace ValleyHighParkingBackend.Controllers;

[ApiController]
[Route("api/payments")]
[Authorize]
public class PaymentsController(AppDbContext db, ISmsService sms) : ControllerBase
{
    private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Record(PaymentRequest request)
    {
        if (request.Amount <= 0) return BadRequest(new { message = "Amount must be greater than zero." });
        var registration = await db.Registrations.FindAsync(request.RegistrationId);
        if (registration is null) return NotFound(new { message = "Registration not found." });

        var payment = new Payment {
            RegistrationId = request.RegistrationId, Amount = request.Amount,
            PaymentReference = request.PaymentReference, Remarks = request.Remarks,
            Status = "Pending"
        };
        db.Payments.Add(payment);
        await db.SaveChangesAsync();
        return Ok(payment);
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetAll([FromQuery] string? status)
    {
        var query = db.Payments.Include(x => x.Registration).ThenInclude(x => x!.Student).AsQueryable();
        if (!string.IsNullOrWhiteSpace(status)) query = query.Where(x => x.Status == status);
        return Ok(await query.OrderByDescending(x => x.CreatedAt).ToListAsync());
    }

    [HttpGet("mine")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> Mine()
    {
        var data = await db.Payments.Include(x => x.Registration)
            .Where(x => x.Registration!.StudentId == UserId)
            .OrderByDescending(x => x.CreatedAt).ToListAsync();
        return Ok(data);
    }

    [HttpPut("{id:int}/verify")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Verify(int id, PaymentReviewRequest request)
    {
        if (request.Status is not ("Verified" or "Rejected" or "Pending"))
            return BadRequest(new { message = "Status must be Pending, Verified, or Rejected." });

        var payment = await db.Payments.Include(x => x.Registration)!
            .ThenInclude(x => x!.Student).FirstOrDefaultAsync(x => x.Id == id);
        if (payment is null) return NotFound();

        payment.Status = request.Status;
        payment.Remarks = request.Remarks;
        payment.PaidAt = request.Status == "Verified" ? DateTime.UtcNow : null;
        await db.SaveChangesAsync();

        var student = payment.Registration?.Student;
        if (!string.IsNullOrWhiteSpace(student?.ContactNumber))
            await sms.SendAsync(student.ContactNumber,
                $"Valley High Academy: your parking payment status is {payment.Status}.");
        return Ok(payment);
    }
}
