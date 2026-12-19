
namespace StoreEase.API.Models
{
    public class Sale
    {
        public int SaleId { get; set; }

        public int ProductId { get; set; }

        public int Quantity { get; set; }

        public decimal SellingPrice { get; set; }

        public DateTime SaleDate { get; set; } = DateTime.Now;

        public Product? Product { get; set; }
    }
}
