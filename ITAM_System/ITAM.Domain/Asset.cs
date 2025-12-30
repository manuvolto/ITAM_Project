using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace ITAM.Domain
{
    public class Asset
    {
        public int Id { get; set; }
        public required string Name { get; set; }

        [MaxLength(50)]
        public required string SerialNumber { get; set; }
        public required string Status { get; set; }
        public int? EmployeeId { get; set; }
        [JsonIgnore]
        public Employee? Employee { get; set; }
    }
}
