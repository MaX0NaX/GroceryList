using GroceryList.Api.Interfaces;
using GroceryList.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GroceryList.Api.Controllers
{
    [Route("api")]
    [ApiController]
    public class ShopController : ControllerBase
    {
        private readonly IShopManager shopManager;

        public ShopController(IShopManager shopManager)
        {
            this.shopManager = shopManager;
        }

        [HttpGet("buys")]
        [Authorize]
        public ActionResult<IEnumerable<ShopDto>> GetAllBuys()
        {
            return Ok(shopManager.GetAllBuys());
        }

        [HttpPost("buys")]
        [Authorize]
        public ActionResult<ShopDto> AddBuy([FromBody] ShopDto shopDto)
        {
            if (shopDto == null)
                return BadRequest("Purchase cannot by null");

            ShopDto added = shopManager.AddBuy(shopDto);
            return CreatedAtAction(
                nameof(GetShopById),
                new { id = added.Id },
                added);
        }

        [HttpGet("buys/{id}")]
        [Authorize]
        public ActionResult<ShopDto> GetShopById(ulong id)
        {
            var dto = shopManager.GetShopById(id);
            return dto is null ? NotFound() : Ok(dto);
        }

        [HttpPut("buys/{id}")]
        [Authorize]
        public ActionResult<ShopDto> UpdateBuy(ulong id, [FromBody] ShopDto shopDto)
        {
            if (shopDto == null || id != shopDto.Id)
                return BadRequest("Shop ID mismatch");
            var existingBuy = shopManager.GetShopById(id);
            if (existingBuy is null) return NotFound();
            var updatedBuy = shopManager.UpdateBuy(id, shopDto);
            return Ok(updatedBuy);
        }

        [HttpDelete("buys/{id}")]
        [Authorize]
        public IActionResult DeleteBuy(ulong id)
        {
            var dto = shopManager.GetShopById(id);
            if (dto is null) return NotFound();
            shopManager.DeleteBuy(id);
            return NoContent();
        }
    }
}
