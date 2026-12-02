using ElizaBeth.Api.Data.Entities;

namespace ElizaBeth.Api.Contracts;

public record RegisterRequest(string Name, string Email, string Password, int Age, string Country, string Gender, List<string> Roles, string? About);

public record LoginRequest(string Email, string Password);

public record UpdateProfileRequest(string Name);

public record UserDto(int Id, string Name, string Email, int Age, string Country, string Gender, List<string> Roles, string About, bool IsAdmin)
{
    public static UserDto From(User u) => new(u.Id, u.Name, u.Email, u.Age, u.Country, u.Gender, u.Roles, u.About, u.IsAdmin);
}

public record AuthResponse(string Token, UserDto User);

public record LocalizedText(string Ru, string En);

public record ProductDto(int Id, string Category, LocalizedText Title, LocalizedText Description, LocalizedText Details, decimal Price, string ImageUrl, int Stock, double Rating)
{
    public static ProductDto From(Product p) => new(
        p.Id,
        p.Category,
        new LocalizedText(p.TitleRu, p.TitleEn),
        new LocalizedText(p.DescriptionRu, p.DescriptionEn),
        new LocalizedText(p.DetailsRu, p.DetailsEn),
        p.Price,
        p.ImageUrl,
        p.Stock,
        p.Rating);
}

public record FavoriteDto(string Kind, int RefId);

public record OrderLineRequest(int ProductId, int Quantity);

public record CreateOrderRequest(List<OrderLineRequest> Items);

public record OrderItemDto(int ProductId, LocalizedText Title, decimal Price, int Quantity);

public record OrderDto(int Id, string Status, decimal Total, DateTime CreatedAt, List<OrderItemDto> Items)
{
    public static OrderDto From(Order o) => new(
        o.Id,
        o.Status,
        o.Total,
        o.CreatedAt,
        o.Items.Select(i => new OrderItemDto(i.ProductId, new LocalizedText(i.TitleRu, i.TitleEn), i.Price, i.Quantity)).ToList());
}

public record SaveFormRequest(string Title, string? Description, List<FormField> Fields, bool IsPublished);

public record FormDto(int Id, string Title, string Description, List<FormField> Fields, bool IsPublished, DateTime UpdatedAt, int SubmissionsCount)
{
    public static FormDto From(PlaytestForm f, int submissionsCount = 0) =>
        new(f.Id, f.Title, f.Description, f.Fields, f.IsPublished, f.UpdatedAt, submissionsCount);
}

public record SubmitFormRequest(Dictionary<string, string> Values);

public record SubmissionDto(int Id, int UserId, string UserName, Dictionary<string, string> Values, DateTime CreatedAt);
