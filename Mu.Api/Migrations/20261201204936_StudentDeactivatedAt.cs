using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Mu.Api.Migrations
{
    /// <inheritdoc />
    public partial class StudentDeactivatedAt : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "DeletedAt",
                table: "Students",
                newName: "DeactivatedAt");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "DeactivatedAt",
                table: "Students",
                newName: "DeletedAt");
        }
    }
}
