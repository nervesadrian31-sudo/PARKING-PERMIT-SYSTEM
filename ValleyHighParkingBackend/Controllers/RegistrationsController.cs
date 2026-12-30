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
[Route("api/registrations")]
[Authorize]
public class RegistrationsController(AppDbContext db, ISmsService sms) : ControllerBase
{
    private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    [HttpPost]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> Create(RegistrationRequest request)
    {
        var registration = new MotorcycleRegistration {
            StudentId = UserId, PlateNumber = request.PlateNumber.Trim(),
            MotorcycleBrand = request.MotorcycleBrand, MotorcycleModel = request.MotorcycleModel,
            MotorcycleColor = request.MotorcycleColor, EngineNumber = request.EngineNumber,
            ChassisNumber = request.ChassisNumber
        };
        db.Registrations.Add(registration);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetMine), new { }, registration);
    }

    [HttpGet("mine")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> GetMine()
    {
        var data = await db.Registrations.Include(x => x.Documents)
            .Where(x => x.StudentId == UserId).OrderByDescending(x => x.SubmittedAt).ToListAsync();
        return Ok(data);
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetAll([FromQuery] string? status)
    {
        var query = db.Registrations.Include(x => x.Student).Include(x => x.Documents).AsQueryable();
        if (!string.IsNullOrWhiteSpace(status)) query = query.Where(x => x.Status == status);
        return Ok(await query.OrderByDescending(x => x.SubmittedAt).ToListAsync());
    }

    [HttpPut("{id:int}/review")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Review(int id, ReviewRequest request)
    {
        if (request.Status is not ("Approved" or "Rejected" or "Pending"))
            return BadRequest(new { message = "Status must be Pending, Approved, or Rejected." });

        var item = await db.Registrations.Include(x => x.Student).FirstOrDefaultAsync(x => x.Id == id);
        if (item is null) return NotFound();
        item.Status = request.Status;
        item.AdminRemarks = request.Remarks;
        item.ReviewedAt = DateTime.UtcNow;
        await db.SaveChangesAsync();

        if (!string.IsNullOrWhiteSpace(item.Student?.ContactNumber))
            await sms.SendAsync(item.Student.ContactNumber,
                $"Valley High Academy: your motorcycle registration is {item.Status}. {request.Remarks}");

        return Ok(item);
    }
}
