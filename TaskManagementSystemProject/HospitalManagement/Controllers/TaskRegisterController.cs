using Microsoft.AspNetCore.Mvc;
using TaskManagementSystem.Business.EmployeeRegistrationBAL;
using TaskManagementSystem.Business.TaskRegisterBAL;
using TaskManagementSystem.Entities.Model;

namespace TaskManagementSystem.Web.Controllers
{
    public class TaskRegisterController : Controller
    {
        private readonly TaskRegisterBAL _taskRegisterBAL;

        public TaskRegisterController(TaskRegisterBAL taskRegisterBAL)
        {
            _taskRegisterBAL = taskRegisterBAL;
        }

        public async Task<IActionResult> Index()
        {
            var Tasks = await _taskRegisterBAL.GetAllTasksAsync();
            return View(Tasks);
        }

        [HttpGet]
        public IActionResult Create()
        {
            return View();
        }
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(TaskRegister TaskRegisters)
        {

            if (ModelState.IsValid)
            {
                await _taskRegisterBAL.InsertTaskAsync(TaskRegisters);
                return RedirectToAction(nameof(Index));
            }
            return View(TaskRegisters);
        }

        public async Task<IActionResult> Edit(int id)
        {
            // Fix: Use the instance of _employeeRegistrationBAL instead of the class name
            var Tasks = await _taskRegisterBAL.GetTaskByIdAsync(id);
            if (Tasks == null)
            {
                return NotFound();
            }
            return View(Tasks);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, TaskRegister taskRegister)
        {
            if (id != taskRegister.Id)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                await _taskRegisterBAL.UpdateTaskAsync(taskRegister);
                return RedirectToAction(nameof(Index));
            }
            return View(taskRegister);
        }

        public async Task<IActionResult> Delete(int id)
        {
            var Task = await _taskRegisterBAL.GetTaskByIdAsync(id);
            if (Task == null)
            {
                return NotFound();
            }
            return View(Task);
        }

        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteTaskAsync(int Id)
        {
            try
            {
                await _taskRegisterBAL.DeleteTaskAsync(Id);
                TempData["Message"] = "Employee deleted successfully";
                TempData["Type"] = "1"; // Success
            }
            catch (Exception ex)
            {
                // Log the exception if needed
                TempData["Message"] = $"Error deleting employee: {ex.Message}";
                TempData["Type"] = "3"; // Error
            }

            return RedirectToAction(nameof(Index));
                                                                                                 }
    }
}
