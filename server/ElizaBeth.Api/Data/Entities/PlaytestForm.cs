namespace ElizaBeth.Api.Data.Entities;

public class PlaytestForm
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Description { get; set; } = "";
    public List<FormField> Fields { get; set; } = [];
    public bool IsPublished { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

public class FormField
{
    public string Id { get; set; } = "";
    public string Label { get; set; } = "";
    public string Type { get; set; } = "text";
    public bool Required { get; set; }
    public List<string> Options { get; set; } = [];
}

public class FormSubmission
{
    public int Id { get; set; }
    public int FormId { get; set; }
    public int UserId { get; set; }
    public Dictionary<string, string> Values { get; set; } = [];
    public DateTime CreatedAt { get; set; }
}
