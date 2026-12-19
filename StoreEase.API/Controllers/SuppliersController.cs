
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StoreEase.API.Data;
using StoreEase.API.Models;

namespace StoreEase.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SuppliersController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public SuppliersController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Suppliers
        [HttpGet]
        public async Task<IActionResult> GetSuppliers()
        {
            var suppliers = await _context.Suppliers.ToListAsync();

            return Ok(suppliers);
        }

        // GET: api/Suppliers/1
        [HttpGet("{id}")]
        public async Task<IActionResult> GetSupplier(int id)
        {
            var supplier = await _context.Suppliers
                .FirstOrDefaultAsync(s => s.SupplierId == id);

            if (supplier == null)
                return NotFound("Supplier not found.");

            return Ok(supplier);
        }

        // POST: api/Suppliers
        [HttpPost]
        public async Task<IActionResult> CreateSupplier(Supplier supplier)
        {
            _context.Suppliers.Add(supplier);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetSupplier),
                new { id = supplier.SupplierId },
                supplier
            );
        }

        // PUT: api/Suppliers/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateSupplier(int id, Supplier supplier)
        {
            if (id != supplier.SupplierId)
                return BadRequest("Supplier ID mismatch.");

            var existingSupplier = await _context.Suppliers.FindAsync(id);

            if (existingSupplier == null)
                return NotFound("Supplier not found.");

            existingSupplier.SupplierName = supplier.SupplierName;
            existingSupplier.ContactPerson = supplier.ContactPerson;
            existingSupplier.Phone = supplier.Phone;
            existingSupplier.Email = supplier.Email;
            existingSupplier.Address = supplier.Address;
            existingSupplier.IsActive = supplier.IsActive;

            await _context.SaveChangesAsync();

            return Ok(existingSupplier);
        }

        // DELETE: api/Suppliers/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSupplier(int id)
        {
            var supplier = await _context.Suppliers.FindAsync(id);

            if (supplier == null)
                return NotFound("Supplier not found.");

            bool hasProducts = await _context.Products
                .AnyAsync(p => p.SupplierId == id);

            if (hasProducts)
                return BadRequest("Cannot delete supplier because products are assigned to it.");

            _context.Suppliers.Remove(supplier);

            await _context.SaveChangesAsync();

            return Ok("Supplier deleted successfully.");
        }
    }
}
