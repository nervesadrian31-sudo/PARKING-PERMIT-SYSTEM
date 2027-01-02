
namespace ValleyHighParkingBackend.Models;

public class PasswordResetCode
{
    public int Id { get; set; }

    public int UserId { get; set; }

    public string CodeHash { get; set; } = string.Empty;

    public DateTime ExpiresAt { get; set; }

    public bool IsUsed { get; set; }

    // Relationship to User
    public User User { get; set; } = null!;
}
