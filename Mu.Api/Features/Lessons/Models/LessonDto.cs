using Mu.Api.Features.Students.Models;

namespace Mu.Api.Features.Lessons.Model;

public record LessonDto
{
  public Guid Id { get; init; }
  public Guid StudentId { get; init; }
  public StudentDto? Student { get; init; }
  public DateTime DateOfLesson { get; init; }
}
