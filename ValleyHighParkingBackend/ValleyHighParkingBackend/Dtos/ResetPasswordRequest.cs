
namespace ValleyHighParkingBackend.Dtos;

public record ResetPasswordRequest(
    string Email,
    string Code,
    string NewPassword
);
