using AutoMapper;
using GroceryList.Api.Interfaces;
using GroceryList.Api.Models;
using GroceryList.Data.Interfaces;
using GroceryList.Data.Models;
using System.Security.Claims;

public class RecipeManager : IRecipeManager
{
    private readonly IRecipeRepository _repo;
    private readonly IMapper _mapper;
    private readonly IHttpContextAccessor _http;

    public RecipeManager(IRecipeRepository repo, IMapper mapper, IHttpContextAccessor http)
    {
        _repo = repo; _mapper = mapper; _http = http;
    }

    private string? CurrentUserId =>
        _http.HttpContext?.User?.FindFirstValue(ClaimTypes.NameIdentifier);

    public IList<RecipeDto> GetAllRecipes()
    {
        var userId = CurrentUserId ?? "";
        if (string.IsNullOrEmpty(userId)) return new List<RecipeDto>();
        var data = _repo.QueryForUser(userId).ToList();
        return _mapper.Map<IList<RecipeDto>>(data);
    }

    public RecipeDto? GetRecipeById(ulong recipeId)
    {
        var userId = CurrentUserId ?? "";
        if (string.IsNullOrEmpty(userId)) return null;

        var entity = _repo.FindByIdForUser(recipeId, userId);
        return entity is null ? null : _mapper.Map<RecipeDto>(entity);
    }

    public RecipeDto AddRecipe(RecipeDto dto)
    {
        var userId = CurrentUserId ?? throw new UnauthorizedAccessException();
        var e = _mapper.Map<Recipe>(dto);
        e.OwnerId = userId;
        e.IsPublic = false;
        _repo.Add(e);
        return _mapper.Map<RecipeDto>(e);
    }

    public RecipeDto UpdateRecipe(ulong id, RecipeDto dto)
    {
        var userId = CurrentUserId ?? throw new UnauthorizedAccessException();
        var existing = _repo.FindByIdForUser(id, userId);
        if (existing is null) throw new KeyNotFoundException("Recipe not found");

        var keepOwner = existing.OwnerId;
        var keepPublic = existing.IsPublic;
        _mapper.Map(dto, existing);
        existing.OwnerId = keepOwner;
        existing.IsPublic = keepPublic;

        _repo.Update(existing);
        return _mapper.Map<RecipeDto>(existing);
    }

    public void DeleteRecipe(ulong id)
    {
        var userId = CurrentUserId ?? throw new UnauthorizedAccessException();
        var existing = _repo.FindByIdForUser(id, userId);
        if (existing is null) throw new KeyNotFoundException("Recipe not found");
        _repo.Delete(id);
    }

    public IList<RecipeDto> GetPublicRecipes()
        => _mapper.Map<IList<RecipeDto>>(_repo.QueryPublic().ToList());


    public RecipeDto? GetPublicById(ulong id)
    {
        var e = _repo.QueryAllNoFilter()
                     .FirstOrDefault(r => r.RecipeId == id && r.IsPublic);
        return e == null ? null : _mapper.Map<RecipeDto>(e);
    }
}
