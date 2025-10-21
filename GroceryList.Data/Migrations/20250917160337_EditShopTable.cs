using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GroceryList.Data.Migrations
{
    /// <inheritdoc />
    public partial class EditShopTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "RecipeId",
                table: "Shops",
                newName: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Id",
                table: "Shops",
                newName: "RecipeId");
        }
    }
}
