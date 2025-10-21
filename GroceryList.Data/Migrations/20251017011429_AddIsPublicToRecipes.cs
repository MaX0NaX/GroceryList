using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GroceryList.Data.Migrations
{
    public partial class AddIsPublicToRecipes : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // (volitelné) sjednocení defaultů v Shops – to je idempotentní
            migrationBuilder.AlterColumn<string>(
                name: "Name",
                table: "Shops",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AlterColumn<string>(
                name: "ItemsSerialized",
                table: "Shops",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            // Recipe.Note -> nullable (bezpečné)
            migrationBuilder.AlterColumn<string>(
                name: "Note",
                table: "Recipes",
                type: "nvarchar(max)",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            // >>> Přidat IsPublic jen pokud ještě není:
            migrationBuilder.Sql(@"
IF COL_LENGTH('dbo.Recipes','IsPublic') IS NULL
BEGIN
    ALTER TABLE [dbo].[Recipes] ADD [IsPublic] bit NOT NULL CONSTRAINT DF_Recipes_IsPublic DEFAULT(0);
    -- volitelně: dropnout default constraint hned po přidání, aby byl stav čistý
    DECLARE @dfName nvarchar(128);
    SELECT @dfName = dc.name
    FROM sys.default_constraints dc
    JOIN sys.columns c ON c.default_object_id = dc.object_id
    WHERE dc.parent_object_id = OBJECT_ID('dbo.Recipes') AND c.name = 'IsPublic';
    IF @dfName IS NOT NULL EXEC('ALTER TABLE [dbo].[Recipes] DROP CONSTRAINT [' + @dfName + ']');
END
");
            // POZOR: Žádné OwnerId / indexy / FK už sem nedávej.
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Odstranit IsPublic jen pokud existuje:
            migrationBuilder.Sql(@"
IF COL_LENGTH('dbo.Recipes','IsPublic') IS NOT NULL
BEGIN
    ALTER TABLE [dbo].[Recipes] DROP COLUMN [IsPublic];
END
");

            // vrátit Note zpět na NOT NULL (jen pokud chceš přesně revertovat)
            migrationBuilder.AlterColumn<string>(
                name: "Note",
                table: "Recipes",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldNullable: true);

            // revert defaultů Shops (volitelné)
            migrationBuilder.AlterColumn<string>(
                name: "Name",
                table: "Shops",
                type: "nvarchar(max)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldDefaultValue: "");

            migrationBuilder.AlterColumn<string>(
                name: "ItemsSerialized",
                table: "Shops",
                type: "nvarchar(max)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldDefaultValue: "");
        }
    }
}
