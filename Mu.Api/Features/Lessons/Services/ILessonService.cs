using Mu.Api.Features.Lessons.Model;

namespace Mu.Api.Features.Lessons.Services;

public interface ILessonService
{
  Task<LessonDto> CreateLessonAsync(CreateLessonRequest request);
  Task<LessonDto> GetLessonAsync(Guid lessonId);
  Task<IReadOnlyList<LessonDto>> GetLessonsListAsync(WeekInterval dates);
  Task EditLessonAsync(Guid lessonId, UpdateLessonRequest request);
  Task DeleteLessonAsync(Guid lessonId);
}