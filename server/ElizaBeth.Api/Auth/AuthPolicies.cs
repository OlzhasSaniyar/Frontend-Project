using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;

namespace ElizaBeth.Api.Auth;

public static class AuthPolicies
{
    public const string Admin = "admin";
    public const string AdminClaim = "admin";

    public static int UserId(this ClaimsPrincipal principal) =>
        int.Parse(principal.FindFirstValue(JwtRegisteredClaimNames.Sub) ?? principal.FindFirstValue(ClaimTypes.NameIdentifier)!);
}
