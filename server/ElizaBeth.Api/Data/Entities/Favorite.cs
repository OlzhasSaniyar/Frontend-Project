namespace ElizaBeth.Api.Data.Entities;

public class Favorite
{
    public int UserId { get; set; }
    public string Kind { get; set; } = "";
    public int RefId { get; set; }
    public DateTime CreatedAt { get; set; }
}
