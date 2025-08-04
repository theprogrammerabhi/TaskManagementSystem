using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManagementSystem.Entities.Model;

namespace TaskManagementSystem.Infrastructure.Contract
{
    public interface ITaskRegisterRepository
    {
        Task<IEnumerable<TaskRegister>> GetAllTasksAsync();

        Task<TaskRegister> GetTaskIdAsync(int TaskId);

        Task InsertTaskAsync(TaskRegister taskRegister);

        Task UpdateTaskAsync(TaskRegister taskRegister);

        Task DeleteTaskAsync(int TaskId);
    }
}
