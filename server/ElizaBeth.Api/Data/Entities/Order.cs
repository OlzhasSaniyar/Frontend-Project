namespace ElizaBeth.Api.Data.Entities;

public class Order
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string Status { get; set; } = "created";
    public decimal Total { get; set; }
    public DateTime CreatedAt { get; set; }
    public List<OrderItem> Items { get; set; } = [];
}

public class OrderItem
{
    public int Id { get; set; }
    public int OrderId { get; set; }
    public int ProductId { get; set; }
    public string TitleRu { get; set; } = "";
    public string TitleEn { get; set; } = "";
    public decimal Price { get; set; }
    public int Quantity { get; set; }
}
