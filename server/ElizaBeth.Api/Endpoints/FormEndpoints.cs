using System.Security.Claims;
using ElizaBeth.Api.Auth;
using ElizaBeth.Api.Contracts;
using ElizaBeth.Api.Data;
using ElizaBeth.Api.Data.Entities;
using ElizaBeth.Api.Forms;
using Microsoft.EntityFrameworkCore;

namespace ElizaBeth.Api.Endpoints;

public static class FormEndpoints
{
    public static void MapFormEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/forms");
        group.MapGet("/", ListPublished);
        group.MapGet("/{id:int}", Get);
        group.MapPost("/{id:int}/submissions", Submit).RequireAuthorization();

        var admin = group.MapGroup("/admin").RequireAuthorization(AuthPolicies.Admin);
        admin.MapGet("/", ListAll);
        admin.MapPost("/", Create);
        admin.MapPut("/{id:int}", Update);
        admin.MapDelete("/{id:int}", Delete);
        admin.MapGet("/{id:int}/submissions", Submissions);
    }

    private static async Task<IResult> ListPublished(AppDbContext db)
    {
        var forms = await db.Forms.AsNoTracking().Where(f => f.IsPublished).OrderByDescending(f => f.UpdatedAt).ToListAsync();
        return Results.Ok(forms.Select(f => FormDto.From(f)));
    }

    private static async Task<IResult> Get(int id, AppDbContext db, ClaimsPrincipal principal)
    {
        var form = await db.Forms.FindAsync(id);
        var canSeeDraft = principal.HasClaim(AuthPolicies.AdminClaim, "true");
        if (form is null || (!form.IsPublished && !canSeeDraft)) return Results.NotFound();
        return Results.Ok(FormDto.From(form));
    }

    private static async Task<IResult> Submit(int id, SubmitFormRequest request, AppDbContext db, ClaimsPrincipal principal)
    {
        var form = await db.Forms.FindAsync(id);
        if (form is null || !form.IsPublished) return Results.NotFound();

        var errors = FormRules.ValidateValues(form.Fields, request.Values);
        if (errors.Count > 0) return errors.ToValidationProblem();

        var known = form.Fields.Select(f => f.Id).ToHashSet();
        var submission = new FormSubmission
        {
            FormId = id,
            UserId = principal.UserId(),
            Values = request.Values.Where(v => known.Contains(v.Key)).ToDictionary(v => v.Key, v => v.Value.Trim()),
            CreatedAt = DateTime.UtcNow,
        };
        db.FormSubmissions.Add(submission);
        await db.SaveChangesAsync();
        return Results.Created($"/api/forms/{id}/submissions/{submission.Id}", new { submission.Id });
    }

    private static async Task<IResult> ListAll(AppDbContext db)
    {
        var forms = await db.Forms
            .AsNoTracking()
            .OrderByDescending(f => f.UpdatedAt)
            .Select(f => new { Form = f, Count = db.FormSubmissions.Count(s => s.FormId == f.Id) })
            .ToListAsync();
        return Results.Ok(forms.Select(x => FormDto.From(x.Form, x.Count)));
    }

    private static async Task<IResult> Create(SaveFormRequest request, AppDbContext db)
    {
        var errors = FormRules.ValidateSchema(request.Title, request.Fields);
        if (errors.Count > 0) return errors.ToValidationProblem();

        var now = DateTime.UtcNow;
        var form = new PlaytestForm
        {
            Title = request.Title.Trim(),
            Description = request.Description?.Trim() ?? "",
            Fields = request.Fields,
            IsPublished = request.IsPublished,
            CreatedAt = now,
            UpdatedAt = now,
        };
        db.Forms.Add(form);
        await db.SaveChangesAsync();
        return Results.Created($"/api/forms/{form.Id}", FormDto.From(form));
    }

    private static async Task<IResult> Update(int id, SaveFormRequest request, AppDbContext db)
    {
        var form = await db.Forms.FindAsync(id);
        if (form is null) return Results.NotFound();

        var errors = FormRules.ValidateSchema(request.Title, request.Fields);
        if (errors.Count > 0) return errors.ToValidationProblem();

        form.Title = request.Title.Trim();
        form.Description = request.Description?.Trim() ?? "";
        form.Fields = request.Fields;
        form.IsPublished = request.IsPublished;
        form.UpdatedAt = DateTime.UtcNow;
        await db.SaveChangesAsync();
        return Results.Ok(FormDto.From(form));
    }

    private static async Task<IResult> Delete(int id, AppDbContext db)
    {
        var deleted = await db.Forms.Where(f => f.Id == id).ExecuteDeleteAsync();
        return deleted == 0 ? Results.NotFound() : Results.NoContent();
    }

    private static async Task<IResult> Submissions(int id, AppDbContext db)
    {
        var rows = await db.FormSubmissions
            .AsNoTracking()
            .Where(s => s.FormId == id)
            .OrderByDescending(s => s.CreatedAt)
            .Join(db.Users, s => s.UserId, u => u.Id, (s, u) => new SubmissionDto(s.Id, s.UserId, u.Name, s.Values, s.CreatedAt))
            .ToListAsync();
        return Results.Ok(rows);
    }
}
