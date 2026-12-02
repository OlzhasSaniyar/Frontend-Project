using System.Globalization;
using System.Text.RegularExpressions;
using ElizaBeth.Api.Data.Entities;

namespace ElizaBeth.Api.Forms;

public static partial class FormRules
{
    public static readonly string[] FieldTypes = ["text", "email", "number", "select"];
    public const int MaxFields = 30;

    [GeneratedRegex(@"^[^\s@]+@[^\s@]+\.[^\s@]+$")]
    public static partial Regex EmailPattern();

    public static Dictionary<string, string> ValidateSchema(string title, List<FormField> fields)
    {
        var errors = new Dictionary<string, string>();
        if (string.IsNullOrWhiteSpace(title)) errors["title"] = "required";
        if (fields.Count > MaxFields) errors["fields"] = "tooMany";

        foreach (var field in fields)
        {
            if (string.IsNullOrWhiteSpace(field.Id) || string.IsNullOrWhiteSpace(field.Label)) errors[field.Id] = "label";
            else if (!FieldTypes.Contains(field.Type)) errors[field.Id] = "type";
            else if (field.Type == "select" && field.Options.Count(o => !string.IsNullOrWhiteSpace(o)) == 0) errors[field.Id] = "options";
        }

        if (fields.Select(f => f.Id).Distinct().Count() != fields.Count) errors["fields"] = "duplicateId";
        return errors;
    }

    public static Dictionary<string, string> ValidateValues(List<FormField> fields, Dictionary<string, string> values)
    {
        var errors = new Dictionary<string, string>();
        foreach (var field in fields)
        {
            var value = values.GetValueOrDefault(field.Id, "").Trim();
            var error = CheckValue(field, value);
            if (error is not null) errors[field.Id] = error;
        }
        return errors;
    }

    private static string? CheckValue(FormField field, string value) => (field, value) switch
    {
        ({ Required: true }, "") => "required",
        (_, "") => null,
        ({ Type: "email" }, _) when !EmailPattern().IsMatch(value) => "email",
        ({ Type: "number" }, _) when !double.TryParse(value, NumberStyles.Float, CultureInfo.InvariantCulture, out _) => "number",
        ({ Type: "select" }, _) when !field.Options.Contains(value) => "option",
        _ => null,
    };
}
