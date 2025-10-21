using System.Text.Json.Serialization;

namespace GroceryList.Api.Models
{
    public class ShopDto
    {
        [JsonPropertyName("_id")]
        public ulong Id { get; set; }
        public string Name { get; set; } = "";
        public List<string> Items { get; set; } = new List<string>();
    }
}
