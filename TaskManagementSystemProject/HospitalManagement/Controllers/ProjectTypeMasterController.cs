using Microsoft.AspNetCore.Mvc;
using TaskManagementSystem.Business.EmployeeRegistrationBAL;
using TaskManagementSystem.Business.ProjectTypeMasterBAL;
using TaskManagementSystem.Business.TaskRegisterBAL;
using TaskManagementSystem.Entities.Model;

namespace TaskManagementSystem.Web.Controllers
{
    public class ProjectTypeMasterController : Controller
    {
        private readonly ProjectTypeMasterBAL _projectTypeMasterBAL;

        public ProjectTypeMasterController(ProjectTypeMasterBAL projectTypeMasterBAL)
        {
            _projectTypeMasterBAL = projectTypeMasterBAL;
        }

        public async Task<IActionResult> Index()
        {
            var ProjectType = await _projectTypeMasterBAL.GetAllProjectAsync();
            return View(ProjectType);
        }


        [HttpGet]
        public IActionResult Create()
        {
            return View();
        }
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(ProjectTypeMaster ProjectTypeMaster)
        {

            if (ModelState.IsValid)
            {
                await _projectTypeMasterBAL.InsertTaskAsync(ProjectTypeMaster);
                return RedirectToAction(nameof(Index));
            }
            return View(ProjectTypeMaster);
        }
    }
}
