namespace ElizaBeth.Api.Data.Entities;

public class User
{
    public int Id { get; set; }
    public string Email { get; set; } = "";
    public string Name { get; set; } = "";
    public string PasswordHash { get; set; } = "";
    public int Age { get; set; }
    public string Country { get; set; } = "";
    public string Gender { get; set; } = "";
    public List<string> Roles { get; set; } = [];
    public string About { get; set; } = "";
    public bool IsAdmin { get; set; }
    public DateTime CreatedAt { get; set; }
}
