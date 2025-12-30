using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ITAM.Domain.Dtos
{
    public class AssetUpdateDto
    {
        public required string Name { get; set; }
        public required string SerialNumber { get; set; }
        public required string Status { get; set; }
    }
}
