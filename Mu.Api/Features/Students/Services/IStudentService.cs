using Mu.Api.Features.Students.Models;

namespace Mu.Api.Features.Students.Services;

public interface IStudentService
{
  Task<StudentDto> CreateStudentAsync(CreateStudentRequest request, CancellationToken ct);
  Task<StudentDto> GetStudentAsync(Guid studentId, CancellationToken ct);
  Task<IReadOnlyList<StudentDto>> GetStudentsListAsync(CancellationToken ct);
  Task EditStudentAsync(Guid studentId, UpdateStudentRequest request, CancellationToken ct);
  Task DeactivateStudentAsync(Guid studentId, CancellationToken ct);

}