namespace ElizaBeth.Api.Auth;

public class JwtOptions
{
    public string Issuer { get; set; } = "elizabeth-api";
    public string Audience { get; set; } = "elizabeth-web";
    public string Key { get; set; } = "";
    public int LifetimeDays { get; set; } = 7;
}

public class AdminOptions
{
    public List<string> Emails { get; set; } = [];
}
