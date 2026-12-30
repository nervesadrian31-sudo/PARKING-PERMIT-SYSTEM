using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ValleyHighParkingBackend.Data;
using ValleyHighParkingBackend.Dtos;
using ValleyHighParkingBackend.Models;

namespace ValleyHighParkingBackend.Controllers;

[ApiController]
[Route("api/permits")]
[Authorize]
public class PermitsController(AppDbContext db) : ControllerBase
{
    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Issue(PermitRequest request)
    {
        var registration = await db.Registrations.FindAsync(request.RegistrationId);
        if (registration is null) return NotFound(new { message = "Registration not found." });
        if (registration.Status != "Approved")
            return BadRequest(new { message = "Only approved registrations can receive a permit." });
        if (await db.Permits.AnyAsync(x => x.RegistrationId == request.RegistrationId && x.Status == "Active"))
            return Conflict(new { message = "An active permit already exists for this registration." });

        var permit = new Permit {
            RegistrationId = request.RegistrationId,
            PermitNumber = request.PermitNumber,
            ValidUntil = request.ValidUntil
        };
        db.Permits.Add(permit);
        await db.SaveChangesAsync();
        return Ok(permit);
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> All() =>
        Ok(await db.Permits.Include(x => x.Registration).ThenInclude(x => x!.Student).ToListAsync());

    [HttpGet("mine")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> Mine()
    {
        var id = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        return Ok(await db.Permits.Include(x => x.Registration)
            .Where(x => x.Registration!.StudentId == id).ToListAsync());
    }

    [HttpPut("{id:int}/status")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] string status)
    {
        var permit = await db.Permits.FindAsync(id);
        if (permit is null) return NotFound();
        if (status is not ("Active" or "Expired" or "Revoked"))
            return BadRequest(new { message = "Invalid permit status." });
        permit.Status = status;
        await db.SaveChangesAsync();
        return Ok(permit);
    }
}
