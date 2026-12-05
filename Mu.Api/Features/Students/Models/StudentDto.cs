using Mu.Entities.Students;

namespace Mu.Api.Features.Students.Models;

public record StudentDto
{
  public required Guid Id { get; init; }
  public required string Fullname { get; init; }
  public required SubjectLevel SubjectLevel { get; init; }
  public required bool IsActive { get; init; }
}