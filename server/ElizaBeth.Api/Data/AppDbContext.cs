using ElizaBeth.Api.Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace ElizaBeth.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Favorite> Favorites => Set<Favorite>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();
    public DbSet<PlaytestForm> Forms => Set<PlaytestForm>();
    public DbSet<FormSubmission> FormSubmissions => Set<FormSubmission>();

    protected override void OnModelCreating(ModelBuilder model)
    {
        model.Entity<User>(e =>
        {
            e.HasIndex(u => u.Email).IsUnique();
            e.Property(u => u.Email).HasMaxLength(256);
            e.Property(u => u.Name).HasMaxLength(64);
        });

        model.Entity<Product>(e =>
        {
            e.Property(p => p.Price).HasPrecision(12, 2);
            e.HasIndex(p => p.Category);
        });

        model.Entity<Favorite>(e =>
        {
            e.HasKey(f => new { f.UserId, f.Kind, f.RefId });
            e.Property(f => f.Kind).HasMaxLength(16);
            e.HasOne<User>().WithMany().HasForeignKey(f => f.UserId).OnDelete(DeleteBehavior.Cascade);
        });

        model.Entity<Order>(e =>
        {
            e.Property(o => o.Total).HasPrecision(12, 2);
            e.HasOne<User>().WithMany().HasForeignKey(o => o.UserId).OnDelete(DeleteBehavior.Cascade);
            e.HasMany(o => o.Items).WithOne().HasForeignKey(i => i.OrderId).OnDelete(DeleteBehavior.Cascade);
            e.HasIndex(o => o.UserId);
        });

        model.Entity<OrderItem>(e => e.Property(i => i.Price).HasPrecision(12, 2));

        model.Entity<PlaytestForm>(e =>
        {
            e.Property(f => f.Title).HasMaxLength(200);
            e.Property(f => f.Fields).HasColumnType("jsonb");
        });

        model.Entity<FormSubmission>(e =>
        {
            e.Property(s => s.Values).HasColumnType("jsonb");
            e.HasOne<PlaytestForm>().WithMany().HasForeignKey(s => s.FormId).OnDelete(DeleteBehavior.Cascade);
            e.HasOne<User>().WithMany().HasForeignKey(s => s.UserId).OnDelete(DeleteBehavior.Cascade);
            e.HasIndex(s => s.FormId);
        });
    }
}
