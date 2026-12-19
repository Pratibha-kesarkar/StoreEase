
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StoreEase.API.Data;

namespace StoreEase.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public DashboardController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Dashboard
        [HttpGet]
        public async Task<IActionResult> GetDashboard()
        {
            var totalProducts = await _context.Products.CountAsync();

            var totalCategories = await _context.Categories.CountAsync();

            var totalSuppliers = await _context.Suppliers.CountAsync();

            var totalPurchases = await _context.Purchases.CountAsync();

            var totalSales = await _context.Sales.CountAsync();

            var lowStockProducts = await _context.Products
                .Where(p => p.StockQuantity < 10)
                .CountAsync();

            var totalStock = await _context.Products
                .SumAsync(p => (int?)p.StockQuantity) ?? 0;

            return Ok(new
            {
                TotalProducts = totalProducts,
                TotalCategories = totalCategories,
                TotalSuppliers = totalSuppliers,
                TotalPurchases = totalPurchases,
                TotalSales = totalSales,
                LowStockProducts = lowStockProducts,
                TotalStock = totalStock
            });
        }
    }
}
