using GroceryList.Api.Models;

namespace GroceryList.Api.Interfaces
{
    public interface IShopManager
    {
        IList<ShopDto> GetAllBuys();
        ShopDto AddBuy(ShopDto shopDto);
        ShopDto? GetShopById(ulong id);
        ShopDto UpdateBuy(ulong id, ShopDto dto);
        void DeleteBuy(ulong Id);
    }
}
