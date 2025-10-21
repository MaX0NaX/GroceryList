using GroceryList.Data.Interfaces;
using GroceryList.Data.Models;
using Microsoft.EntityFrameworkCore;

namespace GroceryList.Data.Repositories
{
    public class ShopRepository : BaseRepository<Shop>, IShopRepository
    {
        private readonly GroceryListDbContext _ctx;

        public ShopRepository(GroceryListDbContext ctx) : base(ctx)
        {
            _ctx = ctx;
        }

        public IQueryable<Shop> QueryForUser(string userId)
            => _ctx.Shops.Where(s => s.OwnerId == userId).AsNoTracking();

        public Shop? FindByIdForUser(ulong id, string userId)
            => _ctx.Shops.FirstOrDefault(s => s.Id == id && s.OwnerId == userId);
    }
}
