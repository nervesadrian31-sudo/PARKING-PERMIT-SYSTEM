using Microsoft.AspNetCore.Mvc;

namespace ValleyHighParkingBackend.Controllers;

[ApiController]
[Route("api/health")]
public class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get() => Ok(new { status = "API is running", time = DateTime.UtcNow });
}
