using TaskManagementSystem.Data;
using TaskManagementSystem.Infrastructure.Contract;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TaskManagementSystem.Infrastructure.Repository
{
  public class UnitOfWork : IUnitOfWork
    {
        private readonly TaskManagementSystemContext _context;
        public UnitOfWork(TaskManagementSystemContext context)
        {
            _context = context;
        }
        public IEmployeeRegistrationRepository EmployeeRegistrationRepository => new EmployeeRegistrationRepository(_context);

        public ITaskRegisterRepository TaskRegisterRepository => new TaskRegisterRepository(_context);
    }
}