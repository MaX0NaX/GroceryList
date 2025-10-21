using AutoMapper;
using GroceryList.Api.Interfaces;
using GroceryList.Api.Models;
using GroceryList.Data.Interfaces;
using GroceryList.Data.Models;
using System.Security.Claims;

public class ShopManager : IShopManager
{
    private readonly IShopRepository _repo;
    private readonly IMapper _mapper;
    private readonly IHttpContextAccessor _http;

    public ShopManager(IShopRepository repo, IMapper mapper, IHttpContextAccessor http)
    {
        _repo = repo; _mapper = mapper; _http = http;
    }

    private string? CurrentUserId =>
        _http.HttpContext?.User?.FindFirstValue(ClaimTypes.NameIdentifier);

    public IList<ShopDto> GetAllBuys()
    {
        var userId = CurrentUserId ?? "";
        if (string.IsNullOrEmpty(userId)) return new List<ShopDto>();
        var data = _repo.QueryForUser(userId).ToList();
        return _mapper.Map<IList<ShopDto>>(data);
    }

    public ShopDto? GetShopById(ulong id)
    {
        var userId = CurrentUserId ?? "";
        if (string.IsNullOrEmpty(userId)) return null;
        var e = _repo.FindByIdForUser(id, userId);
        return e is null ? null : _mapper.Map<ShopDto>(e);
    }

    public ShopDto AddBuy(ShopDto dto)
    {
        var userId = CurrentUserId ?? throw new UnauthorizedAccessException();
        var e = _mapper.Map<Shop>(dto);
        e.OwnerId = userId;
        _repo.Add(e);
        return _mapper.Map<ShopDto>(e);
    }

    public ShopDto UpdateBuy(ulong id, ShopDto dto)
    {
        var userId = CurrentUserId ?? throw new UnauthorizedAccessException();
        var existing = _repo.FindByIdForUser(id, userId);
        if (existing is null) throw new KeyNotFoundException("Purchase not found");

        var keepOwner = existing.OwnerId;
        _mapper.Map(dto, existing);
        existing.OwnerId = keepOwner;

        _repo.Update(existing);
        return _mapper.Map<ShopDto>(existing);
    }

    public void DeleteBuy(ulong id)
    {
        var userId = CurrentUserId ?? throw new UnauthorizedAccessException();
        var existing = _repo.FindByIdForUser(id, userId);
        if (existing is null) throw new KeyNotFoundException("Purchase not found");
        _repo.Delete(id);
    }
}
