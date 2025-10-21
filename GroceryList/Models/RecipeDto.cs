using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Mvc.ModelBinding;

namespace GroceryList.Api.Models
{
    public class RecipeDto
    {
        [JsonPropertyName("_id")]
        public ulong RecipeId { get; set; }

        public string Name { get; set; } = "";
        public List<string> Ingredients { get; set; } = new();
        public string? Note { get; set; }

        public bool IsPublic { get; set; }

        [JsonIgnore]
        [BindNever]
        public string? OwnerId { get; set; }
    }
}
