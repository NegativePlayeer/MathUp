using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Mu.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddLessonDateOfLessonIndex : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateIndex(
                name: "IX_Lessons_DateOfLesson",
                table: "Lessons",
                column: "DateOfLesson");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Lessons_DateOfLesson",
                table: "Lessons");
        }
    }
}
