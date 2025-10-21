using GroceryList.Api.Models;

namespace GroceryList.Api.Interfaces
{
        public interface IRecipeManager
        {
            IList<RecipeDto> GetAllRecipes();
            RecipeDto AddRecipe(RecipeDto recipeDto);
            RecipeDto? GetRecipeById(ulong recipeId);
            void DeleteRecipe(ulong recipeId);
            RecipeDto UpdateRecipe(ulong recipeId, RecipeDto dto);
        }
}
