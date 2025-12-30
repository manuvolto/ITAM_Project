using Microsoft.AspNetCore.Mvc;
using ITAM.Persistence;
using ITAM.Domain;
using ITAM.Application;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;
using ITAM.Domain.Dtos;

namespace ITAM.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AssetsController : ControllerBase
    {
        private readonly ITAMDbContext _context;
        private readonly IAssetService _assetService;

        public AssetsController(ITAMDbContext context, IAssetService assetService)
        {
            _context = context;
            _assetService = assetService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Asset>>> GetAssets()
        {
            return await _context.Assets.Include(a => a.Employee).ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Asset>> GetAsset(int id)
        {
            var asset = await _context.Assets
                .Include(a => a.Employee)
                .FirstOrDefaultAsync(a => a.Id == id);

            if (asset == null)
            {
                return NotFound();
            }

            return asset;
        }

        [HttpPost]
        public async Task<ActionResult<Asset>> PostAsset(Asset asset)
        {
            _context.Assets.Add(asset);
            await _context.SaveChangesAsync();

            var newAsset = await _context.Assets
                .Include(a => a.Employee)
                .FirstOrDefaultAsync(a => a.Id == asset.Id);

            return CreatedAtAction(nameof(GetAsset), new { id = newAsset.Id }, newAsset);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutAsset(int id, AssetUpdateDto dto)
        {
            var asset = await _context.Assets.FindAsync(id);
            if (asset == null)
            {
                return NotFound();
            }

            asset.Name = dto.Name;
            asset.SerialNumber = dto.SerialNumber;
            asset.Status = dto.Status;

            if (asset.EmployeeId.HasValue && dto.Status == "Disponible")
            {
                return BadRequest("Cannot change status to 'Disponible' while assigned.");
            }
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Assets.Any(e => e.Id == id))
                {
                    return NotFound();
                }
                throw;
            }
            return NoContent();
        }

            [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteAsset(int id)
        {
            var asset = await _context.Assets.FindAsync(id);
            if (asset == null)
            {
                return NotFound();
            }

            _context.Assets.Remove(asset);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpPut("{assetId}/Assign/{employeeId}")]
        public async Task<ActionResult<Asset>> AssignAsset(int assetId, int employeeId)
        {
            var updatedAsset = await _assetService.AssignAssetAsync(assetId, employeeId);
            if (updatedAsset == null)
            {
                return NotFound("Asset or Employee not found, or asset is already assigned/unavailable.");
            }
            var finalAsset = await _context.Assets.Include(a => a.Employee).FirstOrDefaultAsync(a => a.Id == updatedAsset.Id);
            return Ok(finalAsset);
        }

        [HttpPut("{assetId}/Unassign")]
        public async Task<ActionResult<Asset>> UnassignAsset(int assetId)
        {
            var updatedAsset = await _assetService.UnassignAssetAsync(assetId);
            if (updatedAsset == null)
            {
                return NotFound("Asset not found.");
            }
            return Ok(updatedAsset);
        }
    }
}