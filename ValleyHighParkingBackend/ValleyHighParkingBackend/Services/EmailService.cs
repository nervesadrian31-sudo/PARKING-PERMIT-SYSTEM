
using System.Net;
using System.Net.Mail;

namespace ValleyHighParkingBackend.Services;

public interface IEmailService
{
    Task SendAsync(string toEmail, string subject, string body);
}

public class EmailService(IConfiguration configuration) : IEmailService
{
    public async Task SendAsync(string toEmail, string subject, string body)
    {
        var host = configuration["EmailSettings:Host"]
            ?? throw new InvalidOperationException("SMTP host is missing.");

        var portText = configuration["EmailSettings:Port"] ?? "587";

        if (!int.TryParse(portText, out var port))
            throw new InvalidOperationException("SMTP port is invalid.");

        var senderEmail = configuration["EmailSettings:SenderEmail"]
            ?? throw new InvalidOperationException("Sender email is missing.");

        var senderPassword = configuration["EmailSettings:SenderPassword"]
            ?? throw new InvalidOperationException("Sender password is missing.");

        var senderName = configuration["EmailSettings:SenderName"]
            ?? "Valley High Academy";

        // TEMPORARY DEBUGGING
        Console.WriteLine("========== SMTP DEBUG ==========");
        Console.WriteLine($"Environment: {Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT")}");
        Console.WriteLine($"SMTP Host: {host}");
        Console.WriteLine($"SMTP Port: {port}");
        Console.WriteLine($"SMTP Sender: {senderEmail}");
        Console.WriteLine("================================");

        using var smtp = new SmtpClient(host, port)
        {
            Credentials = new NetworkCredential(senderEmail, senderPassword),
            EnableSsl = true,
            DeliveryMethod = SmtpDeliveryMethod.Network,
            UseDefaultCredentials = false,
            Timeout = 30000
        };

        using var mail = new MailMessage
        {
            From = new MailAddress(senderEmail, senderName),
            Subject = subject,
            Body = body,
            IsBodyHtml = true
        };

        mail.To.Add(toEmail);

        await smtp.SendMailAsync(mail);
    }
}
