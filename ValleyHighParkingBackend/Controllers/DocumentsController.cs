using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ValleyHighParkingBackend.Data;
using ValleyHighParkingBackend.Dtos;
using ValleyHighParkingBackend.Models;

namespace ValleyHighParkingBackend.Controllers;

[ApiController]
[Route("api/documents")]
[Authorize]
public class DocumentsController(AppDbContext db, IWebHostEnvironment environment) : ControllerBase
{
    [HttpPost("{registrationId:int}/upload")]
    [Authorize(Roles = "Student")]
    [RequestSizeLimit(10_000_000)]
    public async Task<IActionResult> Upload(int registrationId, IFormFile file, [FromForm] string documentType)
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var registration = await db.Registrations.FirstOrDefaultAsync(x =>
            x.Id == registrationId && x.StudentId == userId);
        if (registration is null) return NotFound(new { message = "Registration not found." });
        if (file.Length == 0) return BadRequest(new { message = "Please select a file." });

        var allowed = new[] { ".pdf", ".jpg", ".jpeg", ".png" };
        var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
        if (!allowed.Contains(extension)) return BadRequest(new { message = "Only PDF, JPG, and PNG files are allowed." });

        var folder = Path.Combine(environment.ContentRootPath, "uploads");
        Directory.CreateDirectory(folder);
        var safeName = $"{Guid.NewGuid():N}{extension}";
        var fullPath = Path.Combine(folder, safeName);
        await using (var stream = System.IO.File.Create(fullPath))
            await file.CopyToAsync(stream);

        var document = new RegistrationDocument {
            RegistrationId = registrationId, DocumentType = documentType,
            FilePath = $"/uploads/{safeName}"
        };
        db.Documents.Add(document);
        await db.SaveChangesAsync();
        return Ok(document);
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetAll() =>
        Ok(await db.Documents.Include(x => x.Registration).ThenInclude(x => x!.Student).ToListAsync());

    [HttpPut("{id:int}/review")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Review(int id, ReviewRequest request)
    {
        var doc = await db.Documents.FindAsync(id);
        if (doc is null) return NotFound();
        if (request.Status is not ("Approved" or "Rejected" or "Pending"))
            return BadRequest(new { message = "Invalid document status." });
        doc.Status = request.Status;
        doc.Remarks = request.Remarks;
        await db.SaveChangesAsync();
        return Ok(doc);
    }
}
