using Mu.Api.Features.Students.Models;

namespace Mu.Api.Features.Lessons.Model;

public record LessonDto
{
  public required Guid Id { get; init; }
  public required StudentDto Student { get; init; }
  public required DateTime DateOfLesson { get; init; }
  public required int DurationMinutes { get; init; }
}

public record WeekInterval(DateTime from, DateTime to);
