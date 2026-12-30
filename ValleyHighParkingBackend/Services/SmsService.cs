namespace ValleyHighParkingBackend.Services;

public interface ISmsService
{
    Task<bool> SendAsync(string phoneNumber, string message);
}

// Development placeholder: logs messages instead of sending real SMS.
// Replace this with your SMS provider integration after obtaining official API credentials.
public class LoggingSmsService(ILogger<LoggingSmsService> logger) : ISmsService
{
    public Task<bool> SendAsync(string phoneNumber, string message)
    {
        logger.LogInformation("SMS placeholder to {Phone}: {Message}", phoneNumber, message);
        return Task.FromResult(true);
    }
}
