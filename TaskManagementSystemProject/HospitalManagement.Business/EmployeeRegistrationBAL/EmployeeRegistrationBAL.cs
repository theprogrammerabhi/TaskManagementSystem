using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManagementSystem.Data;
using TaskManagementSystem.Entities.Model;

namespace TaskManagementSystem.Business.EmployeeRegistrationBAL
{
    public class EmployeeRegistrationBAL
    {
        private readonly TaskManagementSystemContext _context;

        public EmployeeRegistrationBAL(TaskManagementSystemContext context)
        {
            _context = context;
        }


        public async Task<IEnumerable<EmployeeRegistration>> GetAllEmployeesAsync()
        {
            return await _context.EmployeeRegistration.ToListAsync();
        }
        public async Task<EmployeeRegistration> GetEmployeeByIdAsync(int employeeId)
        {
            return await _context.EmployeeRegistration.FindAsync(employeeId);
        }
        public async Task InsertEmployeeAsync(EmployeeRegistration employeeRegistration)
        {
            await _context.EmployeeRegistration.AddAsync(employeeRegistration);
            await _context.SaveChangesAsync();
        }
        public async Task UpdateEmployeeAsync(EmployeeRegistration employeeRegistration)
        {
            _context.EmployeeRegistration.Update(employeeRegistration);
            await _context.SaveChangesAsync();
        }
        public async Task DeleteEmployeeAsync(int employeeId)
        {
            var employee = await _context.EmployeeRegistration.FindAsync(employeeId);
            if (employee != null)
            {
                _context.EmployeeRegistration.Remove(employee);
                await _context.SaveChangesAsync();
            }
        }
    }
}
