using ITAM.Domain;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace ITAM.Application
{
    public interface IEmployeeService
    {
        Task<List<Employee>> GetAllEmployeesAsync();
        Task<Employee?> GetEmployeeByIdAsync(int id);
        Task<Employee> AddEmployeeAsync(Employee employee);
        Task UpdateEmployeeAsync(Employee employee);
        Task DeleteEmployeeAsync(int id);
        Task<bool> HasAssignedAssetsAsync(int employeeId);
    }
}