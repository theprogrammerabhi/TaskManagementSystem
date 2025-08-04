using Microsoft.AspNetCore.Mvc;
using TaskManagementSystem.Business.EmployeeRegistrationBAL;
using TaskManagementSystem.Entities.Model;

namespace TaskManagementSystem.Web.Controllers
{
    public class EmployeeRegistrationController : Controller
    {
        private readonly EmployeeRegistrationBAL _employeeRegistrationBAL;

        public EmployeeRegistrationController(EmployeeRegistrationBAL employeeRegistrationBAL)
        {
            _employeeRegistrationBAL = employeeRegistrationBAL;
        }

        public async Task<IActionResult> Index()
        {
            var employees = await _employeeRegistrationBAL.GetAllEmployeesAsync();
            return View(employees);
        }

        [HttpGet]
        public IActionResult Create()
        {
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(EmployeeRegistration employeeRegistrations)
        {
            if (ModelState.IsValid)
            {
                await _employeeRegistrationBAL.InsertEmployeeAsync(employeeRegistrations);
                return RedirectToAction(nameof(Index));
            }
            return View(employeeRegistrations);
        }

        public async Task<IActionResult> Edit(int id)
        {
            // Fix: Use the instance of _employeeRegistrationBAL instead of the class name
            var employee = await _employeeRegistrationBAL.GetEmployeeByIdAsync(id);
            if (employee == null)
            {
                return NotFound();
            }
            return View(employee);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, EmployeeRegistration employeeRegistration)
        {
            if (id != employeeRegistration.EmployeeId)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                await _employeeRegistrationBAL.UpdateEmployeeAsync(employeeRegistration);
                return RedirectToAction(nameof(Index));
            }
            return View(employeeRegistration);
        }

        public async Task<IActionResult> Delete(int id)
        {
            var employee = await _employeeRegistrationBAL.GetEmployeeByIdAsync(id);
            if (employee == null)
            {
                return NotFound();
            }
            return View(employee);
        }

        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteEmployeeAsync(int employeeId)
        {
            try
            {
                await _employeeRegistrationBAL.DeleteEmployeeAsync(employeeId);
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
