namespace ValleyHighParkingBackend.Dtos;

public record RegisterRequest(string FullName, string Email, string Password,
    string ContactNumber, string? GradeOrSection);
public record LoginRequest(string Email, string Password);
public record RegistrationRequest(string PlateNumber, string MotorcycleBrand,
    string MotorcycleModel, string? MotorcycleColor, string? EngineNumber, string? ChassisNumber);
public record ReviewRequest(string Status, string? Remarks);
public record PaymentRequest(int RegistrationId, decimal Amount, string PaymentReference, string? Remarks);
public record PaymentReviewRequest(string Status, string? Remarks);
public record PermitRequest(int RegistrationId, string PermitNumber, DateTime ValidUntil);
public record SmsRequest(int StudentId, string Message);
public record SettingRequest(string Key, string Value);
