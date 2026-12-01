using Microsoft.EntityFrameworkCore;
using Mu.Api.Features.Students.Models;
using Mu.Api.Infrastructure.Exceptions;
using Mu.Entities.Students;

namespace Mu.Api.Features.Students.Services;

public class StudentService : IStudentService
{
  private readonly StudentContext _studentContext;
  private readonly ILogger<StudentService> _logger;

  public StudentService(
    StudentContext studentContext,
    ILogger<StudentService> logger
  )
  {
    _studentContext = studentContext;
    _logger = logger;
  }

  public async Task<StudentDto> CreateStudentAsync(CreateStudentRequest request, CancellationToken ct)
  {
    var entity = new Student
    {
      Fullname = request.Fullname!.Trim(),
      SubjectLevel = request.SubjectLevel!.Value
    };

    _studentContext.Students.Add(entity);
    await _studentContext.SaveChangesAsync(ct);

    return ToDto(entity);
  }

  public async Task<StudentDto> GetStudentAsync(Guid studentId, CancellationToken ct)
  {
    var student = await _studentContext.Students.Where(s => s.Id == studentId).Select(s => ToDto(s)).FirstOrDefaultAsync(ct);

    if (student is null)
      throw new NotFoundException($"Student with id {studentId} not found");


    return student;

  }

  public async Task<IReadOnlyList<StudentDto>> GetStudentsListAsync(CancellationToken ct)
  {
    var students = await _studentContext.Students.Select(s => ToDto(s)).ToListAsync(ct);

    return students;
  }

  public async Task EditStudentAsync(Guid studentId, UpdateStudentRequest request, CancellationToken ct)
  {
    var entity = await _studentContext.Students.FindAsync([studentId], ct);

    if (entity is null)
      throw new NotFoundException($"Student with id {studentId} not found");

    entity.Fullname = request.Fullname!.Trim();
    entity.SubjectLevel = request.SubjectLevel!.Value;

    await _studentContext.SaveChangesAsync(ct);

    _logger.LogInformation("Student with Id {StudentId} was edited", studentId);
  }

  public async Task DeactivateStudentAsync(Guid studentId, CancellationToken ct)
  {
    var entity = await _studentContext.Students.FindAsync([studentId], ct);

    if (entity is null)
      throw new NotFoundException($"Student with id {studentId} not found");

    var currentDate = DateTime.UtcNow;

    if (entity.DeactivatedAt is not null)
      throw new BusinessRuleException($"Student with id {studentId} is currently deactivated");

    entity.DeactivatedAt = currentDate;
    var futureLessons = await _studentContext.Lessons.Where(l => l.StudentId == studentId && l.DateOfLesson > currentDate).ToListAsync(ct);

    _studentContext.Lessons.RemoveRange(futureLessons);
    await _studentContext.SaveChangesAsync(ct);

    _logger.LogInformation("Student with Id {StudentId} was deactivated", studentId);
  }

  private static StudentDto ToDto(Student student)
  {
    return new StudentDto
    {
      Id = student.Id,
      Fullname = student.Fullname,
      SubjectLevel = student.SubjectLevel,
      IsActive = !student.DeactivatedAt.HasValue
    };
  }


}