using ITAM.Domain;
using System.Threading.Tasks;

namespace ITAM.Application
{
    public interface IAssetService
    {
        Task<Asset?> AssignAssetAsync(int assetId, int employeeId);
        Task<Asset?> UnassignAssetAsync(int assetId);
    }
}
