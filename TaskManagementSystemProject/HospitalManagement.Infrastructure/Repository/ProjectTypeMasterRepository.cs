using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using TaskManagementSystem.Data;
using TaskManagementSystem.Entities.Model;

namespace TaskManagementSystem.Infrastructure.Repository
{
    public class ProjectTypeMasterRepository
    {
        private readonly TaskManagementSystemContext _context;

        public ProjectTypeMasterRepository(TaskManagementSystemContext context)
        {
            _context = context;
        }


        public async Task<IEnumerable<ProjectTypeMaster>> GetAllProjectAsync()
        {
            return await _context.ProjectTypeMaster.ToListAsync();
        }


        public async Task<ProjectTypeMaster> GetProjectTypeMasterIdAsync(int ProjectId)
        {
            return await _context.ProjectTypeMaster.FindAsync(ProjectId);
        }
        
        public async Task InsertProjectTypeMasterAsync(ProjectTypeMaster projectTypeMaster)
        {
            await _context.ProjectTypeMaster.AddAsync(projectTypeMaster);
            await _context.SaveChangesAsync();
        }
    }
}
