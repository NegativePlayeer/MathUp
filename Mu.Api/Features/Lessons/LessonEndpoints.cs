using Mu.Api.Features.Lessons.Model;
using Mu.Api.Features.Lessons.Services;

namespace Mu.Api.Lessons;

public static class LessonEndpoints
{

    const string BaseRoute = "/api/lessons";
    public static void MapLessonEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup(BaseRoute).WithTags("Lessons");

        group.MapPost("/", async (
            CreateLessonRequest request,
            ILessonService service
        ) =>
        {
            var lesson = await service.CreateLessonAsync(request);

            return TypedResults.Created($"{BaseRoute}/{lesson.Id}", lesson);
        })
        .WithName("CreateLesson")
        .WithSummary("Create a lesson")
        .WithDescription("Returns 422 if the student is deactivated.");

        group.MapGet("/{lessonId:guid}", async (
            Guid lessonId,
            ILessonService service
        ) =>
        {
            var lesson = await service.GetLessonAsync(lessonId);

            return TypedResults.Ok(lesson);
        })
        .WithName("GetLesson")
        .WithSummary("Get a lesson by id");

        group.MapGet("/", async (
            ILessonService service,
            [AsParameters] WeekInterval dates
            ) =>
        {
            var lessons = await service.GetLessonsListAsync(dates);

            return TypedResults.Ok(lessons);
        })
        .WithName("GetLessons")
        .WithSummary("List all lessons (filtered by dates) with student info");

        group.MapPut("/{lessonId:guid}", async (
            Guid lessonId,
            UpdateLessonRequest request,
            ILessonService service
        ) =>
        {
            await service.EditLessonAsync(lessonId, request);

            return TypedResults.NoContent();
        })
        .WithName("UpdateLesson")
        .WithSummary("Update a lesson")
        .WithDescription("Returns 422 if the student is deactivated.");

        group.MapDelete("/{lessonId:guid}", async (
            Guid lessonId,
            ILessonService service
        ) =>
        {
            await service.DeleteLessonAsync(lessonId);

            return TypedResults.NoContent();
        })
        .WithName("DeleteLesson")
        .WithSummary("Delete a lesson");
    }
}
