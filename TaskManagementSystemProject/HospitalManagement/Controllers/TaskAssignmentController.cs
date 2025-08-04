using Microsoft.AspNetCore.Mvc;

namespace TaskManagementSystem.Web.Controllers
{
    public class TaskAssignmentController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        public IActionResult Create()
        {
            return View();
        }
    }
}
