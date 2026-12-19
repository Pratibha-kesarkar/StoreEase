
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StoreEase.API.Data;
using StoreEase.API.Models;

namespace StoreEase.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PurchasesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public PurchasesController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Purchases
        [HttpGet]
        public async Task<IActionResult> GetPurchases()
        {
            var purchases = await _context.Purchases
                .Include(p => p.Product)
                .Include(p => p.Supplier)
                .ToListAsync();

            return Ok(purchases);
        }

        // GET: api/Purchases/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetPurchase(int id)
        {
            var purchase = await _context.Purchases
                .Include(p => p.Product)
                .Include(p => p.Supplier)
                .FirstOrDefaultAsync(p => p.PurchaseId == id);

            if (purchase == null)
                return NotFound("Purchase not found.");

            return Ok(purchase);
        }

        // POST: api/Purchases
        [HttpPost]
        public async Task<IActionResult> CreatePurchase(Purchase purchase)
        {
            if (purchase.Quantity <= 0)
                return BadRequest("Quantity must be greater than zero.");

            if (purchase.PurchasePrice < 0)
                return BadRequest("Purchase price cannot be negative.");

            var product = await _context.Products
                .FirstOrDefaultAsync(p => p.ProductId == purchase.ProductId);

            if (product == null)
                return NotFound("Product not found.");

            var supplier = await _context.Suppliers
                .FirstOrDefaultAsync(s => s.SupplierId == purchase.SupplierId);

            if (supplier == null)
                return NotFound("Supplier not found.");

            if (product.SupplierId != purchase.SupplierId)
                return BadRequest("Selected supplier is not assigned to this product.");

            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                product.StockQuantity += purchase.Quantity;

                _context.Purchases.Add(purchase);

                await _context.SaveChangesAsync();
                await transaction.CommitAsync();

                return Ok(new
                {
                    Message = "Purchase created successfully.",
                    UpdatedStock = product.StockQuantity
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
