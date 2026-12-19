
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StoreEase.API.Data;
using StoreEase.API.Models;

namespace StoreEase.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SalesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public SalesController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Sales
        [HttpGet]
        public async Task<IActionResult> GetSales()
        {
            var sales = await _context.Sales
                .Include(s => s.Product)
                .ToListAsync();

            return Ok(sales);
        }

        // GET: api/Sales/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetSale(int id)
        {
            var sale = await _context.Sales
                .Include(s => s.Product)
                .FirstOrDefaultAsync(s => s.SaleId == id);

            if (sale == null)
                return NotFound("Sale not found.");

            return Ok(sale);
        }

        // POST: api/Sales
        [HttpPost]
        public async Task<IActionResult> CreateSale(Sale sale)
        {
            if (sale.Quantity <= 0)
                return BadRequest("Quantity must be greater than zero.");

            if (sale.SellingPrice < 0)
                return BadRequest("Selling price cannot be negative.");

            var product = await _context.Products
                .FirstOrDefaultAsync(p => p.ProductId == sale.ProductId);

            if (product == null)
                return NotFound("Product not found.");

            if (product.StockQuantity < sale.Quantity)
                return BadRequest("Insufficient stock available.");

            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                product.StockQuantity -= sale.Quantity;

                _context.Sales.Add(sale);

                await _context.SaveChangesAsync();
                await transaction.CommitAsync();

                return Ok(new
                {
                    Message = "Sale created successfully.",
                    RemainingStock = product.StockQuantity
                });
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }
    }
}
