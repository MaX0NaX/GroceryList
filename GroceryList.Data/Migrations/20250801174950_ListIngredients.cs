using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GroceryList.Data.Migrations
{
    /// <inheritdoc />
    public partial class ListIngredients : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Ingredients",
                table: "Recipes",
                newName: "IngredientsSerialized");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "IngredientsSerialized",
                table: "Recipes",
                newName: "Ingredients");
        }
    }
}
