using ITAM.Domain;
using ITAM.Persistence;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;

namespace ITAM.Application
{
    public class AssetService : IAssetService
    {
        private readonly ITAMDbContext _context;

        public AssetService(ITAMDbContext context)
        {
            _context = context;
        }

        public async Task<Asset?> AssignAssetAsync(int assetId, int employeeId)
        {
            var asset = await _context.Assets.FindAsync(assetId);
            if (asset == null)
            {
                return null;
            }

            var employee = await _context.Employees.FindAsync(employeeId);
            if (employee == null)
            {
                return null;
            }

            asset.EmployeeId = employeeId;
            asset.Status = "Asignado";

            await _context.SaveChangesAsync();
            return asset;
        }

        public async Task<Asset?> UnassignAssetAsync(int assetId)
        {
            var asset = await _context.Assets.FindAsync(assetId);
            if (asset == null)
            {
                return null;
            }

            asset.EmployeeId = null;
            asset.Status = "Disponible";

            await _context.SaveChangesAsync();
            return asset;
        }
    }
}
