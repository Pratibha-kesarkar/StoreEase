
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { SaleService } from '../../services/sale.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-sales',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sales.component.html',
  styleUrl: './sales.component.css'
})
export class SalesComponent implements OnInit {

  sales: any[] = [];
  products: any[] = [];

  errorMessage = '';
  successMessage = '';

  sale = {
    productId: 0,
    quantity: 1,
    sellingPrice: 0
  };

  constructor(
    private saleService: SaleService,
    private productService: ProductService
  ) { }

  ngOnInit(): void {
    this.loadSales();
    this.loadProducts();
  }

  loadSales(): void {
    this.saleService.getSales().subscribe({
      next: (data) => {
        this.sales = data;
      },
      error: () => {
        this.errorMessage = 'Unable to load sales.';
      }
    });
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: () => {
        this.errorMessage = 'Unable to load products.';
      }
    });
  }

  onProductChange(): void {
    const selectedProduct = this.products.find(
      p => p.productId === Number(this.sale.productId)
    );

    if (selectedProduct) {
      this.sale.sellingPrice = selectedProduct.price;
    } else {
      this.sale.sellingPrice = 0;
    }
  }

  get availableStock(): number {
    const selectedProduct = this.products.find(
      p => p.productId === Number(this.sale.productId)
    );

    return selectedProduct ? selectedProduct.stockQuantity : 0;
  }

  addSale(): void {

    this.errorMessage = '';
    this.successMessage = '';

    if (
      this.sale.productId <= 0 ||
      this.sale.quantity <= 0 ||
      this.sale.sellingPrice < 0
    ) {
      this.errorMessage = 'Please enter valid sale details.';
      return;
    }

    if (this.sale.quantity > this.availableStock) {
      this.errorMessage = 'Insufficient stock available!';
      return;
    }

    this.saleService.addSale(this.sale).subscribe({
      next: () => {
        this.successMessage = 'Sale added successfully!';

        this.sale = {
          productId: 0,
          quantity: 1,
          sellingPrice: 0
        };

        this.loadSales();
        this.loadProducts();
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message ||
          error.error?.title ||
          'Unable to add sale.';
      }
    });
  }
}
