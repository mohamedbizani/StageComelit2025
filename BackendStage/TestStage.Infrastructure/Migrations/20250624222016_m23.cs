using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TestStage.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class m23 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "passwordResetToken",
                table: "Users",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<DateTime>(
                name: "passwordResetTokenExpiry",
                table: "Users",
                type: "datetime2",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "passwordResetToken",
                table: "Users");

            migrationBuilder.DropColumn(
                name: "passwordResetTokenExpiry",
                table: "Users");
        }
    }
}
