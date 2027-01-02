
using Microsoft.EntityFrameworkCore;
using ValleyHighParkingBackend.Models;

namespace ValleyHighParkingBackend.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
    public DbSet<MotorcycleRegistration> Registrations => Set<MotorcycleRegistration>();
    public DbSet<RegistrationDocument> Documents => Set<RegistrationDocument>();
    public DbSet<Payment> Payments => Set<Payment>();
    public DbSet<Permit> Permits => Set<Permit>();
    public DbSet<SmsNotification> Notifications => Set<SmsNotification>();
    public DbSet<SchoolSetting> Settings => Set<SchoolSetting>();
    public DbSet<PasswordResetCode> PasswordResetCodes => Set<PasswordResetCode>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // USER
        modelBuilder.Entity<User>()
            .HasIndex(x => x.Email)
            .IsUnique();

        // MOTORCYCLE REGISTRATION
        modelBuilder.Entity<MotorcycleRegistration>()
            .HasOne(x => x.Student)
            .WithMany()
            .HasForeignKey(x => x.StudentId)
            .OnDelete(DeleteBehavior.Restrict);

        // REGISTRATION DOCUMENT
        modelBuilder.Entity<RegistrationDocument>()
            .HasOne(x => x.Registration)
            .WithMany(x => x.Documents)
            .HasForeignKey(x => x.RegistrationId);

        // PAYMENT
        modelBuilder.Entity<Payment>()
            .HasOne(x => x.Registration)
            .WithMany()
            .HasForeignKey(x => x.RegistrationId);

        // PERMIT
        modelBuilder.Entity<Permit>()
            .HasOne(x => x.Registration)
            .WithMany()
            .HasForeignKey(x => x.RegistrationId);

        // SMS NOTIFICATION
        modelBuilder.Entity<SmsNotification>()
            .HasOne(x => x.Student)
            .WithMany()
            .HasForeignKey(x => x.StudentId);

        // PASSWORD RESET CODE
        modelBuilder.Entity<PasswordResetCode>(entity =>
        {
            entity.HasKey(x => x.Id);

            entity.Property(x => x.CodeHash)
                .IsRequired()
                .HasMaxLength(64);

            entity.HasOne(x => x.User)
                .WithMany()
                .HasForeignKey(x => x.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasIndex(x => new { x.UserId, x.IsUsed });
        });
    }
}
