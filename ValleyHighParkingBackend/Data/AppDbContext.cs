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

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>().HasIndex(x => x.Email).IsUnique();
        modelBuilder.Entity<MotorcycleRegistration>().HasOne(x => x.Student)
            .WithMany().HasForeignKey(x => x.StudentId).OnDelete(DeleteBehavior.Restrict);
        modelBuilder.Entity<RegistrationDocument>().HasOne(x => x.Registration)
            .WithMany(x => x.Documents).HasForeignKey(x => x.RegistrationId);
        modelBuilder.Entity<Payment>().HasOne(x => x.Registration)
            .WithMany().HasForeignKey(x => x.RegistrationId);
        modelBuilder.Entity<Permit>().HasOne(x => x.Registration)
            .WithMany().HasForeignKey(x => x.RegistrationId);
        modelBuilder.Entity<SmsNotification>().HasOne(x => x.Student)
            .WithMany().HasForeignKey(x => x.StudentId);
        base.OnModelCreating(modelBuilder);
    }
}
