using System.Security.Claims;
using ElizaBeth.Api.Auth;
using ElizaBeth.Api.Contracts;
using ElizaBeth.Api.Data;
using ElizaBeth.Api.Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace ElizaBeth.Api.Endpoints;

public static class OrderEndpoints
{
    private const int MaxQuantity = 99;

    public static void MapOrderEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/orders").RequireAuthorization();
        group.MapGet("/", List);
        group.MapPost("/", Create);
    }

    private static async Task<IResult> List(ClaimsPrincipal principal, AppDbContext db)
    {
        var userId = principal.UserId();
        var orders = await db.Orders
            .AsNoTracking()
            .Include(o => o.Items)
            .Where(o => o.UserId == userId)
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();
        return Results.Ok(orders.Select(OrderDto.From));
    }

    private static async Task<IResult> Create(CreateOrderRequest request, ClaimsPrincipal principal, AppDbContext db)
    {
        var lines = request.Items
            .GroupBy(i => i.ProductId)
            .Select(g => new OrderLineRequest(g.Key, g.Sum(i => i.Quantity)))
            .ToList();

        if (lines.Count == 0 || lines.Any(l => l.Quantity < 1 || l.Quantity > MaxQuantity))
            return Results.BadRequest(new { error = "quantity" });

        var ids = lines.Select(l => l.ProductId).ToList();
        var products = await db.Products.Where(p => ids.Contains(p.Id)).ToDictionaryAsync(p => p.Id);
        if (products.Count != ids.Count) return Results.BadRequest(new { error = "unknownProduct" });

        var outOfStock = lines.Where(l => products[l.ProductId].Stock < l.Quantity).Select(l => l.ProductId).ToList();
        if (outOfStock.Count > 0) return Results.Conflict(new { error = "outOfStock", productIds = outOfStock });

        var order = new Order { UserId = principal.UserId(), CreatedAt = DateTime.UtcNow };
        foreach (var line in lines)
        {
            var product = products[line.ProductId];
            product.Stock -= line.Quantity;
            order.Items.Add(new OrderItem
            {
                ProductId = product.Id,
                TitleRu = product.TitleRu,
                TitleEn = product.TitleEn,
                Price = product.Price,
                Quantity = line.Quantity,
            });
        }
        order.Total = order.Items.Sum(i => i.Price * i.Quantity);

        db.Orders.Add(order);
        await db.SaveChangesAsync();
        return Results.Created($"/api/orders/{order.Id}", OrderDto.From(order));
    }
}
