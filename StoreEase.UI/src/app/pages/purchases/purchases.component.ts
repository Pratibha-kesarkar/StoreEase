import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PurchaseService } from '../../services/purchase.service';
import { ProductService } from '../../services/product.service';
import { SupplierService } from '../../services/supplier.service';

@Component({
  selector: 'app-purchases',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './purchases.component.html',
  styleUrl: './purchases.component.css'
})
export class PurchasesComponent implements OnInit {

  purchases: any[] = [];
  products: any[] = [];
  suppliers: any[] = [];

  errorMessage = '';
  successMessage = '';

  purchase = {
    productId: 0,
    supplierId: 0,
    quantity: 1,
    purchasePrice: 0
  };

  constructor(
    private purchaseService: PurchaseService,
    private productService: ProductService,
    private supplierService: SupplierService
  ) { }

  ngOnInit(): void {
    this.loadPurchases();
    this.loadProducts();
    this.loadSuppliers();
  }

  loadPurchases(): void {
    this.purchaseService.getPurchases().subscribe({
      next: (data) => {
        this.purchases = data;
      },
      error: () => {
        this.errorMessage = 'Unable to load purchases.';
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

  loadSuppliers(): void {
    this.supplierService.getSuppliers().subscribe({
      next: (data) => {
        this.suppliers = data;
      },
      error: () => {
        this.errorMessage = 'Unable to load suppliers.';
      }
    });
  }

  addPurchase(): void {

    this.errorMessage = '';
    this.successMessage = '';

    if (
      this.purchase.productId <= 0 ||
      this.purchase.supplierId <= 0 ||
      this.purchase.quantity <= 0 ||
      this.purchase.purchasePrice < 0
    ) {
      this.errorMessage = 'Please enter valid purchase details.';
      return;
    }

    this.purchaseService.addPurchase(this.purchase).subscribe({
      next: () => {
        this.successMessage = 'Purchase added successfully!';

        this.purchase = {
          productId: 0,
          supplierId: 0,
          quantity: 1,
          purchasePrice: 0
        };

        this.loadPurchases();
        this.loadProducts();
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message ||
          error.error?.title ||
          'Unable to add purchase.';
      }
    });
  }
}