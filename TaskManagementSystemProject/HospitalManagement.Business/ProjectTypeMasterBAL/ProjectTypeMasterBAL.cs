using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using TaskManagementSystem.Data;
using TaskManagementSystem.Entities.Model;

namespace TaskManagementSystem.Business.ProjectTypeMasterBAL
{
    public class ProjectTypeMasterBAL
    {
        private readonly TaskManagementSystemContext _context;

        public ProjectTypeMasterBAL(TaskManagementSystemContext context)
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
        public async Task InsertTaskAsync(ProjectTypeMaster projectTypeMaster)
        {
            await _context.ProjectTypeMaster.AddAsync(projectTypeMaster);
            await _context.SaveChangesAsync();
        }

    }
}
