using System.Security.Claims;
using ElizaBeth.Api.Auth;
using ElizaBeth.Api.Contracts;
using ElizaBeth.Api.Data;
using ElizaBeth.Api.Data.Entities;
using ElizaBeth.Api.Forms;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace ElizaBeth.Api.Endpoints;

public static class AuthEndpoints
{
    private const int MinPasswordLength = 6;
    private const int MinNameLength = 2;
    private const int MinAge = 18;

    public static void MapAuthEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/auth");

        group.MapPost("/register", Register);
        group.MapPost("/login", Login);
        group.MapGet("/me", Me).RequireAuthorization();
        group.MapPut("/me", UpdateMe).RequireAuthorization();
    }

    private static async Task<IResult> Register(RegisterRequest request, AppDbContext db, TokenService tokens, IOptions<AdminOptions> admins)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var errors = new Dictionary<string, string>();
        if (request.Name.Trim().Length < MinNameLength) errors["name"] = "name";
        if (!FormRules.EmailPattern().IsMatch(email)) errors["email"] = "email";
        if (request.Password.Length < MinPasswordLength) errors["password"] = "password";
        if (request.Age < MinAge) errors["age"] = "age";
        if (string.IsNullOrWhiteSpace(request.Country)) errors["country"] = "country";
        if (string.IsNullOrWhiteSpace(request.Gender)) errors["gender"] = "gender";
        if (request.Roles.Count == 0) errors["roles"] = "roles";
        if (errors.Count > 0) return errors.ToValidationProblem();

        if (await db.Users.AnyAsync(u => u.Email == email))
            return Results.Conflict(new { error = "emailTaken" });

        var user = new User
        {
            Email = email,
            Name = request.Name.Trim(),
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
            Age = request.Age,
            Country = request.Country,
            Gender = request.Gender,
            Roles = request.Roles,
            About = request.About?.Trim() ?? "",
            IsAdmin = admins.Value.Emails.Any(a => a.Equals(email, StringComparison.OrdinalIgnoreCase)),
            CreatedAt = DateTime.UtcNow,
        };
        db.Users.Add(user);
        await db.SaveChangesAsync();

        return Results.Ok(new AuthResponse(tokens.Create(user), UserDto.From(user)));
    }

    private static async Task<IResult> Login(LoginRequest request, AppDbContext db, TokenService tokens)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var user = await db.Users.FirstOrDefaultAsync(u => u.Email == email);
        if (user is null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            return Results.Json(new { error = "invalidCredentials" }, statusCode: StatusCodes.Status401Unauthorized);

        return Results.Ok(new AuthResponse(tokens.Create(user), UserDto.From(user)));
    }

    private static async Task<IResult> Me(ClaimsPrincipal principal, AppDbContext db)
    {
        var user = await db.Users.FindAsync(principal.UserId());
        return user is null ? Results.Unauthorized() : Results.Ok(UserDto.From(user));
    }

    private static async Task<IResult> UpdateMe(UpdateProfileRequest request, ClaimsPrincipal principal, AppDbContext db)
    {
        var user = await db.Users.FindAsync(principal.UserId());
        if (user is null) return Results.Unauthorized();
        if (request.Name.Trim().Length < MinNameLength)
            return new Dictionary<string, string> { ["name"] = "name" }.ToValidationProblem();

        user.Name = request.Name.Trim();
        await db.SaveChangesAsync();
        return Results.Ok(UserDto.From(user));
    }
}
