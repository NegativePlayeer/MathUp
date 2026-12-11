using Microsoft.EntityFrameworkCore;
using Mu.Api.Features.Lessons.Model;
using Mu.Api.Features.Lessons.Services;
using Mu.Api.Features.Students.Models;
using Mu.Api.Infrastructure.Exceptions;
using Mu.Entities;

namespace Mu.Api.Lessons.Services;

public class LessonService : ILessonService
{
    private readonly StudentContext _studentContext;
    private readonly ILogger<LessonService> _logger;

    public LessonService(
        StudentContext studentContext,
        ILogger<LessonService> logger
    )
    {
        _studentContext = studentContext;
        _logger = logger;
    }

    public async Task<LessonDto> CreateLessonAsync(CreateLessonRequest request)
    {
        var student = await _studentContext.Students.Where(s => s.Id == request.StudentId).FirstOrDefaultAsync();

        if (student is null)
        {
            throw new NotFoundException($"Student with Id {request.StudentId} not found");
        }

        if (student.DeactivatedAt.HasValue)
        {
            throw new BusinessRuleException($"Student with Id {request.StudentId} is deactivated");
        }

        var lesson = new Lesson
        {
            StudentId = request.StudentId!.Value,
            DateOfLesson = request.DateOfLesson!.Value
        };

        _studentContext.Lessons.Add(lesson);
        await _studentContext.SaveChangesAsync();

        return new LessonDto
        {
            Id = lesson.Id,
            DateOfLesson = lesson.DateOfLesson,
            Student = new StudentDto
            {
                Id = student.Id,
                Fullname = student.Fullname,
                SubjectLevel = student.SubjectLevel,
                IsActive = !student.DeactivatedAt.HasValue
            },
            DurationMinutes = lesson.DurationMinutes
        };
    }

    public async Task<LessonDto> GetLessonAsync(Guid lessonId)
    {

        var lesson = await _studentContext.Lessons.Where(l => l.Id == lessonId).Select(l => new LessonDto
        {
            Id = l.Id,
            DateOfLesson = l.DateOfLesson,
            Student = new StudentDto
            {
                Id = l.Student.Id,
                Fullname = l.Student.Fullname,
                SubjectLevel = l.Student.SubjectLevel,
                IsActive = !l.Student.DeactivatedAt.HasValue
            },
            DurationMinutes = l.DurationMinutes
        }).FirstOrDefaultAsync();

        if (lesson is null)
        {
            throw new NotFoundException($"Lesson with Id {lessonId} not found");
        }

        return lesson;
    }

    public async Task<IReadOnlyList<LessonDto>> GetLessonsListAsync(WeekInterval dates)
    {
        if (dates.from > dates.to)
            throw new BadHttpRequestException($"Date from cannot be greater than date to");

        var query = _studentContext.Lessons.AsQueryable();

        query = query.Where(l => l.DateOfLesson >= dates!.from && l.DateOfLesson < dates!.to);

        var lessons = await query.Select(l => new LessonDto
        {
            Id = l.Id,
            DateOfLesson = l.DateOfLesson,
            Student = new StudentDto
            {
                Id = l.Student.Id,
                Fullname = l.Student.Fullname,
                SubjectLevel = l.Student.SubjectLevel,
                IsActive = !l.Student.DeactivatedAt.HasValue
            },
            DurationMinutes = l.DurationMinutes
        }).ToListAsync();

        return lessons;
    }

    public async Task EditLessonAsync(Guid lessonId, UpdateLessonRequest request)
    {
        var entity = await _studentContext.Lessons.FindAsync(lessonId);

        if (entity is null)
        {
            throw new NotFoundException($"Lesson with Id {lessonId} not found");
        }

        var student = await _studentContext.Students.Where(s => s.Id == request.StudentId).FirstOrDefaultAsync();


        if (student is null)
        {
            throw new NotFoundException($"Student with Id {request.StudentId} not found");
        }

        if (student.DeactivatedAt.HasValue)
        {
            throw new BusinessRuleException($"Student with Id {request.StudentId} is deactivated");
        }

        entity.StudentId = request.StudentId!.Value;
        entity.DateOfLesson = request.DateOfLesson!.Value;

        await _studentContext.SaveChangesAsync();

        _logger.LogInformation("Lesson with id {LessonId} was edited", lessonId);
    }

    public async Task DeleteLessonAsync(Guid lessonId)
    {
        var deletedCount = await _studentContext.Lessons.Where(l => l.Id == lessonId).ExecuteDeleteAsync();

        if (deletedCount is 0)
        {
            throw new NotFoundException($"Lesson with Id {lessonId} not found");
        }

        _logger.LogInformation("Lesson with id {LessonId} was deleted", lessonId);
    }


}