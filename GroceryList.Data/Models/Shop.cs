using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GroceryList.Data.Models
{
    public class Shop
    {
        [Key, DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public ulong Id { get; set; }

        [Required]
        public string Name { get; set; } = "";

        [Required]
        public string ItemsSerialized { get; set; } = "";

        [NotMapped]
        public List<string> Items
        {
            get => string.IsNullOrWhiteSpace(ItemsSerialized)
                ? new List<string>()
                : ItemsSerialized.Split(";;", StringSplitOptions.RemoveEmptyEntries).ToList();

            set => ItemsSerialized = value == null || value.Count == 0
                ? ""
                : string.Join(";;", value);
        }

        public string? OwnerId { get; set; }

        public virtual ApplicationUser? Owner { get; set; }
    }
}

