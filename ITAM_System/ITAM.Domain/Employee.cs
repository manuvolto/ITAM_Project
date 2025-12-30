using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;

namespace ITAM.Domain
{
    public class Employee
    {
        public int Id { get; set; }
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public required string Cedula {  get; set; }
        public required string Department { get; set; }
        public required string Email { get; set; }
        public ICollection<Asset> Assets { get; set; } = new List<Asset>();
    }
}
