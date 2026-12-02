using ElizaBeth.Api.Contracts;
using ElizaBeth.Api.Data;
using ElizaBeth.Api.Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace ElizaBeth.Api.Endpoints;

public static class ProductEndpoints
{
    public static void MapProductEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/products");
        group.MapGet("/", List);
        group.MapGet("/{id:int}", Get);
    }

    private static async Task<IResult> List(AppDbContext db, string? q, string? category, string? sort, string? lang, decimal? minPrice, decimal? maxPrice, bool? inStock)
    {
        IQueryable<Product> query = db.Products.AsNoTracking();

        if (!string.IsNullOrWhiteSpace(category) && category != "all")
            query = query.Where(p => p.Category == category);

        if (!string.IsNullOrWhiteSpace(q))
        {
            var pattern = $"%{q.Trim()}%";
            query = query.Where(p => EF.Functions.ILike(p.TitleRu, pattern) || EF.Functions.ILike(p.TitleEn, pattern));
        }

        if (minPrice is not null) query = query.Where(p => p.Price >= minPrice);
        if (maxPrice is not null) query = query.Where(p => p.Price <= maxPrice);
        if (inStock == true) query = query.Where(p => p.Stock > 0);

        query = (sort, lang) switch
        {
            ("price-asc", _) => query.OrderBy(p => p.Price),
            ("price-desc", _) => query.OrderByDescending(p => p.Price),
            ("rating-desc", _) => query.OrderByDescending(p => p.Rating),
            ("title-asc", "en") => query.OrderBy(p => p.TitleEn),
            ("title-asc", _) => query.OrderBy(p => p.TitleRu),
            ("newest", _) => query.OrderByDescending(p => p.CreatedAt),
            _ => query.OrderBy(p => p.Id),
        };

        var products = await query.ToListAsync();
        return Results.Ok(products.Select(ProductDto.From));
    }

    private static async Task<IResult> Get(int id, AppDbContext db)
    {
        var product = await db.Products.FindAsync(id);
        return product is null ? Results.NotFound() : Results.Ok(ProductDto.From(product));
    }
}
