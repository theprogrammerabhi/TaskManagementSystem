using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManagementSystem.Data;
using TaskManagementSystem.Entities.Model;
using TaskManagementSystem.Infrastructure.Contract;

namespace TaskManagementSystem.Infrastructure.Repository
{
    public class TaskRegisterRepository : ITaskRegisterRepository
    {
        private readonly TaskManagementSystemContext _context;

        public TaskRegisterRepository(TaskManagementSystemContext context)
        {
            _context = context;
        }

        // Implement methods for task management operations here
        public async Task<IEnumerable<TaskRegister>> GetAllTasksAsync()
        {
            return await _context.TaskRegister.ToListAsync();
        }


        public async Task<TaskRegister> GetTaskIdAsync(int TaskId)
        {
            return await _context.TaskRegister.FindAsync(TaskId);
        }

        public async Task InsertTaskAsync(TaskRegister taskRegister)
        {
            await _context.TaskRegister.AddAsync(taskRegister);
            await _context.SaveChangesAsync();
        }
        public async Task UpdateTaskAsync(TaskRegister taskRegister)
        {
            _context.TaskRegister.Update(taskRegister);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteTaskAsync(int TaskId)
        {
            var Task = await GetTaskIdAsync(TaskId);
            if (Task != null)
            {
                _context.TaskRegister.Remove(Task);
                await _context.SaveChangesAsync();
            }
        }
    }
}
