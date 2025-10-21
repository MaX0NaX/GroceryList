using GroceryList.Api.Interfaces;
using GroceryList.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GroceryList.Api.Controllers
{
    [Route("api")]
    [ApiController]

    public class RecipeController : ControllerBase
    {
        private readonly IRecipeManager recipeManager;

        public RecipeController(IRecipeManager recipeManager)
        {
            this.recipeManager = recipeManager;
        }

        [HttpGet("recipes")]
        [Authorize]
        public ActionResult<IEnumerable<RecipeDto>> GetAllRecipes()
        {
            return Ok(recipeManager.GetAllRecipes());
        }

        [HttpPost("recipes")]
        [Authorize]
        public ActionResult<RecipeDto> AddRecipe([FromBody] RecipeDto recipeDto)
        {
            if (recipeDto == null)
                return BadRequest("Recipe cannot be null");

            RecipeDto added = recipeManager.AddRecipe(recipeDto);
            return CreatedAtAction(nameof(GetRecipeById),
                new { recipeId = added.RecipeId },added);
        }

        [HttpGet("recipes/{recipeId}")]
        [Authorize]
        public ActionResult<RecipeDto> GetRecipeById(ulong recipeId)
        {
            var dto = recipeManager.GetRecipeById(recipeId);
            if (dto is null) return NotFound();
            return Ok(dto);
        }

        [HttpPut("recipes/{recipeId}")]
        [Authorize]
        public ActionResult<RecipeDto> UpdateRecipe(ulong recipeId, [FromBody] RecipeDto recipeDto)
        {
            if (recipeDto == null || recipeId != recipeDto.RecipeId)
                return BadRequest("Recipe ID mismatch or recipe is null");
            var existingRecipe = recipeManager.GetRecipeById(recipeId);
            if (existingRecipe is null) return NotFound();
            var updatedRecipe = recipeManager.UpdateRecipe(recipeId, recipeDto);
            return Ok(updatedRecipe);
        }

        [HttpDelete("recipes/{recipeId}")]
        [Authorize]
        public IActionResult DeleteRecipe(ulong recipeId)
        {
            var dto = recipeManager.GetRecipeById(recipeId);
            if (dto is null) return NotFound();
            recipeManager.DeleteRecipe(recipeId);
            return NoContent();
        }
    }
}
