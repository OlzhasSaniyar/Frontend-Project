using System.Security.Claims;
using ElizaBeth.Api.Auth;
using ElizaBeth.Api.Contracts;
using ElizaBeth.Api.Data;
using ElizaBeth.Api.Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace ElizaBeth.Api.Endpoints;

public static class FavoriteEndpoints
{
    private static readonly string[] Kinds = ["product", "item"];

    public static void MapFavoriteEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/favorites").RequireAuthorization();
        group.MapGet("/", List);
        group.MapPut("/{kind}/{refId:int}", Add);
        group.MapDelete("/{kind}/{refId:int}", Remove);
    }

    private static async Task<IResult> List(ClaimsPrincipal principal, AppDbContext db)
    {
        var userId = principal.UserId();
        var favorites = await db.Favorites
            .Where(f => f.UserId == userId)
            .OrderBy(f => f.CreatedAt)
            .Select(f => new FavoriteDto(f.Kind, f.RefId))
            .ToListAsync();
        return Results.Ok(favorites);
    }

    private static async Task<IResult> Add(string kind, int refId, ClaimsPrincipal principal, AppDbContext db)
    {
        if (!Kinds.Contains(kind)) return Results.BadRequest(new { error = "kind" });
        var userId = principal.UserId();
        if (!await db.Favorites.AnyAsync(f => f.UserId == userId && f.Kind == kind && f.RefId == refId))
        {
            db.Favorites.Add(new Favorite { UserId = userId, Kind = kind, RefId = refId, CreatedAt = DateTime.UtcNow });
            await db.SaveChangesAsync();
        }
        return Results.NoContent();
    }

    private static async Task<IResult> Remove(string kind, int refId, ClaimsPrincipal principal, AppDbContext db)
    {
        var userId = principal.UserId();
        await db.Favorites.Where(f => f.UserId == userId && f.Kind == kind && f.RefId == refId).ExecuteDeleteAsync();
        return Results.NoContent();
    }
}
