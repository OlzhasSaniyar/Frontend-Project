namespace ElizaBeth.Api.Endpoints;

public static class ResultExtensions
{
    public static IResult ToValidationProblem(this Dictionary<string, string> errors) =>
        Results.ValidationProblem(errors.ToDictionary(e => e.Key, e => new[] { e.Value }));
}
