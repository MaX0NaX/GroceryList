using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GroceryList.Data.Models
{
    public class Recipe
    {
        [Key, DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public ulong RecipeId { get; set; }

        [Required]
        public string Name { get; set; } = "";

        public string? Note { get; set; }

        [Required]
        public string IngredientsSerialized { get; set; } = "";

        [NotMapped]
        public List<string> Ingredients
        {
            get => string.IsNullOrWhiteSpace(IngredientsSerialized)
                ? new List<string>()
                : IngredientsSerialized.Split(";;").ToList();
            set => IngredientsSerialized = string.Join(";;", value ?? new List<string>());
        }

        public string? OwnerId { get; set; }
        public virtual ApplicationUser? Owner { get; set; }

        public bool IsPublic { get; set; } = false;
    }
}
