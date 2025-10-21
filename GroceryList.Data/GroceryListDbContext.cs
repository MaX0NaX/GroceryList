using GroceryList.Data;
using GroceryList.Data.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

public class GroceryListDbContext : IdentityDbContext<ApplicationUser>
{
    private readonly IHttpContextAccessor _http;
    public string? CurrentUserId { get; }

    public GroceryListDbContext(
        DbContextOptions<GroceryListDbContext> options,
        IHttpContextAccessor http) : base(options)
    {
        _http = http;
        CurrentUserId = _http.HttpContext?.User?.FindFirstValue(ClaimTypes.NameIdentifier);
    }

    public DbSet<Recipe> Recipes { get; set; } = null!;
    public DbSet<Shop> Shops { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Recipe>()
            .HasOne(r => r.Owner)
            .WithMany()
            .HasForeignKey(r => r.OwnerId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Shop>()
            .HasOne(s => s.Owner)
            .WithMany()
            .HasForeignKey(s => s.OwnerId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Recipe>()
            .HasQueryFilter(r => r.IsPublic || r.OwnerId == CurrentUserId);

        modelBuilder.Entity<Shop>()
            .HasQueryFilter(s => s.OwnerId == CurrentUserId);
    }
}

