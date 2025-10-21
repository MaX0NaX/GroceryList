using AutoMapper;
using GroceryList.Api.Models;
using GroceryList.Data.Models;

namespace GroceryList.Api
{
    public class AutomapperConfiguration : Profile
    {
        public AutomapperConfiguration()
        {
            CreateMap<Recipe, RecipeDto>()
                .ForMember(d => d.Ingredients, o => o.MapFrom(s => s.Ingredients))
                .ForMember(d => d.OwnerId, o => o.Ignore());

            CreateMap<RecipeDto, Recipe>()
                .ForMember(d => d.OwnerId, o => o.Ignore())
                .ForMember(d => d.IngredientsSerialized,
                    o => o.MapFrom(s => s.Ingredients == null ? "" : string.Join(";;", s.Ingredients)));
        
        CreateMap<Shop, ShopDto>()
                .ReverseMap();
        }
    }

}
