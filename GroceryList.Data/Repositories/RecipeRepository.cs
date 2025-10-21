using GroceryList.Data.Interfaces;
using GroceryList.Data.Models;
using Microsoft.EntityFrameworkCore;

namespace GroceryList.Data.Repositories
{
    public class RecipeRepository : BaseRepository<Recipe>, IRecipeRepository
    {
        public RecipeRepository(GroceryListDbContext db) : base(db) { }

        public IQueryable<Recipe> QueryAllNoFilter()
            => groceryListDbContext.Recipes.IgnoreQueryFilters().AsQueryable();

        public IQueryable<Recipe> QueryForUser(string ownerId)
            => groceryListDbContext.Recipes.IgnoreQueryFilters().Where(r => r.OwnerId == ownerId);
        public IQueryable<Recipe> QueryPublic()
            => groceryListDbContext.Recipes.IgnoreQueryFilters().Where(r => r.IsPublic);

        public Recipe? FindByIdForUser(ulong id, string ownerId)
            => groceryListDbContext.Recipes
                  .IgnoreQueryFilters()
                  .FirstOrDefault(r => r.RecipeId == id && r.OwnerId == ownerId);

        public Recipe? FindPublicById(ulong id)
            => groceryListDbContext.Recipes
                  .IgnoreQueryFilters()
                  .FirstOrDefault(r => r.RecipeId == id && r.IsPublic);
    }
}
