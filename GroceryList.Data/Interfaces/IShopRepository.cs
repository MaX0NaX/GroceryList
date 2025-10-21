using GroceryList.Data.Models;

namespace GroceryList.Data.Interfaces
{
    public interface IShopRepository : IBaseRepository<Shop>
    {
        IQueryable<Shop> QueryForUser(string userId);

        Shop? FindByIdForUser(ulong id, string userId);
    }
}
