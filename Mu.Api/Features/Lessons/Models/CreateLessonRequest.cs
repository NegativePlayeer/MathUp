using System.ComponentModel.DataAnnotations;
using Mu.Api.Infrastructure.Validation;

namespace Mu.Api.Features.Lessons.Model;

public record CreateLessonRequest
{
    [Required]
    public Guid? StudentId { get; init; }
    [Required]
    [MuFutureDate]
    public DateTime? DateOfLesson { get; init; }
    [Required]
    [Range(30, 240)]
    public int? DurationMinutes { get; init; }
}

