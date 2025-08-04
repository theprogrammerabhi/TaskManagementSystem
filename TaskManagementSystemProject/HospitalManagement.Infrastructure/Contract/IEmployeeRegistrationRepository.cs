using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManagementSystem.Entities.Model;

namespace TaskManagementSystem.Infrastructure.Contract
{
    public interface IEmployeeRegistrationRepository 
    {

        Task<IEnumerable<EmployeeRegistration>> GetAllEmployeesAsync();
        Task<EmployeeRegistration> GetEmployeeeByIdAsync(int employeeId);
        Task InsertEmployeeAsync(EmployeeRegistration employeeRegistrations);

        Task UpdateEmployeeAsync(EmployeeRegistration employeeRegistration);
        Task DeleteEmployeeAsync(int employeeId);
    }
}
