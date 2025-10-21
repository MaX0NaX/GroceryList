using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GroceryList.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddItemsToTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ItemsSerialized",
                table: "Shops",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ItemsSerialized",
                table: "Shops");
        }
    }
}
