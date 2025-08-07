using Microsoft.AspNetCore.Mvc;

namespace TestStage.Controllers
{
    public class OrderController : Controller
    {
        
        public IActionResult Index()
        {
            return View();
        }
    }
}
