using Mu.Api.Features.Students.Models;
using Mu.Api.Features.Students.Services;

namespace Mu.Api.Features.Students;

public static class StudentEndpoints
{
  const string BaseRoute = "/api/students";

  public static void MapStudentEndpoints(this IEndpointRouteBuilder app)
  {
    var group = app.MapGroup(BaseRoute).WithTags("Students");

    group.MapPost("/", async (
      IStudentService service,
      CancellationToken ct,
      CreateStudentRequest request
    ) =>
    {
      var student = await service.CreateStudentAsync(request, ct);

      return TypedResults.Created($"{BaseRoute}/{student.Id}", student);
    })
    .WithName("CreateStudent")
    .WithSummary("Create a student");

    group.MapGet("/{studentId:guid}", async (
      IStudentService service,
      CancellationToken ct,
      Guid studentId
    ) =>
    {
      var student = await service.GetStudentAsync(studentId, ct);

      return TypedResults.Ok(student);
    })
    .WithName("GetStudent")
    .WithSummary("Get a student by id");

    group.MapGet("/", async (
      IStudentService service,
      CancellationToken ct
    ) =>
    {
      var studentsList = await service.GetStudentsListAsync(ct);

      return TypedResults.Ok(studentsList);
    })
    .WithName("GetStudents")
    .WithSummary("List all students (active and deactivated)");

    group.MapPut("/{studentId:guid}", async (
      IStudentService service,
      CancellationToken ct,
      Guid studentId,
      UpdateStudentRequest request
    ) =>
    {
      await service.EditStudentAsync(studentId, request, ct);

      return TypedResults.NoContent();
    })
    .WithName("UpdateStudent")
    .WithSummary("Update a student's name and level");

    group.MapPost("/{studentId:guid}/deactivate", async (
      IStudentService service,
      CancellationToken ct,
      Guid studentId
    ) =>
    {
      await service.DeactivateStudentAsync(studentId, ct);

      return TypedResults.NoContent();
    })
    .WithName("DeactivateStudent")
    .WithSummary("Deactivate a student")
    .WithDescription("Deletes the student's future lessons and keeps past ones. Returns 422 if the student is already deactivated.");
  }
}
