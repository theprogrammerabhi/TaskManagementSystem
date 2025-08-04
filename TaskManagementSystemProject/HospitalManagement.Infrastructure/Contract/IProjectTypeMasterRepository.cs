using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManagementSystem.Entities.Model;

namespace TaskManagementSystem.Infrastructure.Contract
{
    public  interface IProjectTypeMasterRepository
    {
        Task<IEnumerable<ProjectTypeMaster>> GetAllProjectAsync();

        Task<IEnumerable<ProjectTypeMaster>> GetProjectTypeMasterIdAsync();

        Task InsertProjectTypeMasterAsync(ProjectTypeMaster projectTypeMaster);
    }
}
