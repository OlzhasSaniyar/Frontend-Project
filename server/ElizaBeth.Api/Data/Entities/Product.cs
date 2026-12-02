namespace ElizaBeth.Api.Data.Entities;

public class Product
{
    public int Id { get; set; }
    public string Category { get; set; } = "";
    public string TitleRu { get; set; } = "";
    public string TitleEn { get; set; } = "";
    public string DescriptionRu { get; set; } = "";
    public string DescriptionEn { get; set; } = "";
    public string DetailsRu { get; set; } = "";
    public string DetailsEn { get; set; } = "";
    public decimal Price { get; set; }
    public string ImageUrl { get; set; } = "";
    public int Stock { get; set; }
    public double Rating { get; set; }
    public DateTime CreatedAt { get; set; }
}
