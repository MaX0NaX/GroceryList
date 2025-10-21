using GroceryList.Data.Models;

namespace GroceryList.Data.Interfaces
{
    public interface IRecipeRepository : IBaseRepository<Recipe>
    {
        IQueryable<Recipe> QueryAllNoFilter();

        IQueryable<Recipe> QueryForUser(string ownerId);
        IQueryable<Recipe> QueryPublic();

        Recipe? FindByIdForUser(ulong id, string ownerId);
        Recipe? FindPublicById(ulong id);
    }
}
