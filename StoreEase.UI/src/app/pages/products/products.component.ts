
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {

  products: any[] = [];
  errorMessage = '';
  searchText: string = '';
  selectedCategory: string = 'all';
  selectedStock: string = 'all';

  showForm = false;
  isEditMode = false;
  selectedProductId = 0;

  product = {
    productName: '',
    description: '',
    price: 0,
    stockQuantity: 0,
    categoryId: 0,
    supplierId: 0,
    isActive: true
  };

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Unable to load products.';
      }
    });
  }

  get filteredProducts(): any[] {
    return this.products.filter(p => {

      const matchesSearch = p.productName
        .toLowerCase()
        .includes(this.searchText.toLowerCase());

      const matchesCategory =
        this.selectedCategory === 'all' ||
        p.categoryId.toString() === this.selectedCategory;

      const matchesStock =
        this.selectedStock === 'all' ||
        (this.selectedStock === 'in' && p.stockQuantity > 0) ||
        (this.selectedStock === 'out' && p.stockQuantity === 0);

      return matchesSearch && matchesCategory && matchesStock;
    });
  }

  openAddForm(): void {
    this.showForm = true;
    this.isEditMode = false;

    this.product = {
      productName: '',
      description: '',
      price: 0,
      stockQuantity: 0,
      categoryId: 0,
      supplierId: 0,
      isActive: true
    };
  }

  cancelForm(): void {
    this.showForm = false;
    this.errorMessage = '';
  }

  validateProduct(): boolean {

    if (!this.product.productName.trim()) {
      alert('Please enter product name.');
      return false;
    }

    if (this.product.price <= 0 || !Number.isFinite(Number(this.product.price))) {
      alert('Price must be greater than 0.');
      return false;
    }

    if (
      !Number.isInteger(Number(this.product.stockQuantity)) ||
      this.product.stockQuantity < 0
    ) {
      alert('Stock quantity must be 0 or greater.');
      return false;
    }

    if (this.product.categoryId <= 0) {
      alert('Please select a category.');
      return false;
    }

    if (this.product.supplierId <= 0) {
      alert('Please select a supplier.');
      return false;
    }

    return true;
  }

  addProduct(): void {

    if (!this.validateProduct()) {
      return;
    }

    this.productService.addProduct(this.product).subscribe({
      next: () => {
        alert('Product added successfully!');
        this.showForm = false;
        this.loadProducts();
      },
      error: (error) => {
        console.error('Add Product Error:', error);
        alert('Unable to add product.');
      }
    });
  }

  editProduct(product: any): void {

    this.showForm = true;
    this.isEditMode = true;
    this.selectedProductId = product.productId;

    this.product = {
      productName: product.productName,
      description: product.description,
      price: product.price,
      stockQuantity: product.stockQuantity,
      categoryId: product.categoryId,
      supplierId: product.supplierId,
      isActive: product.isActive
    };
  }

  updateProduct(): void {

    if (!this.validateProduct()) {
      return;
    }

    this.productService.updateProduct(
      this.selectedProductId,
      {
        ...this.product,
        productId: this.selectedProductId
      }
    ).subscribe({
      next: () => {
        alert('Product updated successfully!');
        this.showForm = false;
        this.isEditMode = false;
        this.loadProducts();
      },
      error: (error) => {
        console.error('Update Product Error:', error);
        alert('Unable to update product.');
      }
    });
  }

  deleteProduct(id: number): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmDelete) {
      return;
    }

    this.productService.deleteProduct(id).subscribe({
      next: () => {
        alert('Product deleted successfully!');
        this.loadProducts();
      },
      error: (error) => {
        console.error('Delete Product Error:', error);

        alert(
          'Status: ' + error.status +
          '\nError: ' +
          (error.error?.message || error.error?.title || 'Unknown error')
        );
      }
    });
  }
}
