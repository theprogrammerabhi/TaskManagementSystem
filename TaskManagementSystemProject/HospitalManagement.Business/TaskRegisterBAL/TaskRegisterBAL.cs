using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TaskManagementSystem.Data;
using TaskManagementSystem.Entities.Model;

namespace TaskManagementSystem.Business.TaskRegisterBAL
{
    public class TaskRegisterBAL
    {

        private readonly TaskManagementSystemContext _context;

        public TaskRegisterBAL(TaskManagementSystemContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<TaskRegister>> GetAllTasksAsync()
        {
            return await _context.TaskRegister.ToListAsync();
        }
        public async Task<TaskRegister> GetTaskByIdAsync(int taskId)
        {
            return await _context.TaskRegister.FindAsync(taskId);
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

        public async Task DeleteTaskAsync(int taskId)
        {
            var Task = await _context.TaskRegister.FindAsync(taskId);
            if (Task != null)
            {
                _context.TaskRegister.Remove(Task);
                await _context.SaveChangesAsync();
            }
        }
    }
}
