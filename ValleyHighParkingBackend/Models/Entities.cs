using System.ComponentModel.DataAnnotations;

namespace ValleyHighParkingBackend.Models;

public class User
{
    public int Id { get; set; }
    [Required, MaxLength(120)] public string FullName { get; set; } = "";
    [Required, EmailAddress, MaxLength(180)] public string Email { get; set; } = "";
    [Required] public string PasswordHash { get; set; } = "";
    [Required, MaxLength(20)] public string Role { get; set; } = "Student"; // Student or Admin
    [MaxLength(30)] public string? ContactNumber { get; set; }
    [MaxLength(120)] public string? GradeOrSection { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class MotorcycleRegistration
{
    public int Id { get; set; }
    public int StudentId { get; set; }
    public User? Student { get; set; }
    [Required, MaxLength(40)] public string PlateNumber { get; set; } = "";
    [Required, MaxLength(100)] public string MotorcycleBrand { get; set; } = "";
    [Required, MaxLength(100)] public string MotorcycleModel { get; set; } = "";
    [MaxLength(30)] public string? MotorcycleColor { get; set; }
    [MaxLength(100)] public string? EngineNumber { get; set; }
    [MaxLength(100)] public string? ChassisNumber { get; set; }
    [MaxLength(30)] public string Status { get; set; } = "Pending";
    [MaxLength(500)] public string? AdminRemarks { get; set; }
    public DateTime SubmittedAt { get; set; } = DateTime.UtcNow;
    public DateTime? ReviewedAt { get; set; }
    public List<RegistrationDocument> Documents { get; set; } = [];
}

public class RegistrationDocument
{
    public int Id { get; set; }
    public int RegistrationId { get; set; }
    public MotorcycleRegistration? Registration { get; set; }
    [Required, MaxLength(100)] public string DocumentType { get; set; } = "";
    [Required, MaxLength(500)] public string FilePath { get; set; } = "";
    [MaxLength(30)] public string Status { get; set; } = "Pending";
    [MaxLength(500)] public string? Remarks { get; set; }
    public DateTime UploadedAt { get; set; } = DateTime.UtcNow;
}

public class Payment
{
    public int Id { get; set; }
    public int RegistrationId { get; set; }
    public MotorcycleRegistration? Registration { get; set; }
    public decimal Amount { get; set; }
    [MaxLength(100)] public string PaymentReference { get; set; } = "";
    [MaxLength(30)] public string Status { get; set; } = "Pending";
    [MaxLength(500)] public string? Remarks { get; set; }
    public DateTime? PaidAt { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class Permit
{
    public int Id { get; set; }
    public int RegistrationId { get; set; }
    public MotorcycleRegistration? Registration { get; set; }
    [Required, MaxLength(50)] public string PermitNumber { get; set; } = "";
    public DateTime IssuedAt { get; set; } = DateTime.UtcNow;
    public DateTime ValidUntil { get; set; }
    [MaxLength(30)] public string Status { get; set; } = "Active";
}

public class SmsNotification
{
    public int Id { get; set; }
    public int StudentId { get; set; }
    public User? Student { get; set; }
    [Required, MaxLength(30)] public string PhoneNumber { get; set; } = "";
    [Required, MaxLength(500)] public string Message { get; set; } = "";
    [MaxLength(30)] public string Status { get; set; } = "Queued";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class SchoolSetting
{
    public int Id { get; set; }
    [Required, MaxLength(100)] public string Key { get; set; } = "";
    [Required, MaxLength(1000)] public string Value { get; set; } = "";
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}
