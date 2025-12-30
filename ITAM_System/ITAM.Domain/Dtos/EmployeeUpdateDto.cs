using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ITAM.Domain.Dtos
{
    public class EmployeeUpdateDto
    {
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public required string Cedula { get; set; }
        public required string Email { get; set; }
        public required string Department { get; set; }
    }
}
