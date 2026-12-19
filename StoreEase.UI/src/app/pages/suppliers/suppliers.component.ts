
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SupplierService } from '../../services/supplier.service';

@Component({
  selector: 'app-suppliers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './suppliers.component.html',
  styleUrl: './suppliers.component.css'
})
export class SuppliersComponent implements OnInit {

  suppliers: any[] = [];
  errorMessage = '';

  showForm = false;
  isEditMode = false;
  selectedSupplierId = 0;

  supplier = {
    supplierName: '',
    contactPerson: '',
    phone: '',
    email: '',
    address: '',
    isActive: true
  };

  constructor(private supplierService: SupplierService) { }

  ngOnInit(): void {
    this.loadSuppliers();
  }

  loadSuppliers(): void {
    this.supplierService.getSuppliers().subscribe({
      next: (data) => {
        this.suppliers = data;
        this.errorMessage = '';
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Unable to load suppliers.';
      }
    });
  }

  openAddForm(): void {
    this.showForm = true;
    this.isEditMode = false;

    this.supplier = {
      supplierName: '',
      contactPerson: '',
      phone: '',
      email: '',
      address: '',
      isActive: true
    };
  }

  cancelForm(): void {
    this.showForm = false;
  }

  addSupplier(): void {

    if (!this.supplier.supplierName.trim()) {
      alert('Please enter supplier name.');
      return;
    }

    this.supplierService.addSupplier(this.supplier).subscribe({
      next: () => {
        alert('Supplier added successfully!');
        this.showForm = false;
        this.loadSuppliers();
      },
      error: (error) => {
        console.error(error);
        alert('Unable to add supplier.');
      }
    });
  }

  editSupplier(item: any): void {

    this.showForm = true;
    this.isEditMode = true;
    this.selectedSupplierId = item.supplierId;

    this.supplier = {
      supplierName: item.supplierName,
      contactPerson: item.contactPerson,
      phone: item.phone,
      email: item.email,
      address: item.address,
      isActive: item.isActive
    };
  }

  updateSupplier(): void {

    this.supplierService.updateSupplier(
      this.selectedSupplierId,
      {
        ...this.supplier,
        supplierId: this.selectedSupplierId
      }
    ).subscribe({
      next: () => {
        alert('Supplier updated successfully!');
        this.showForm = false;
        this.isEditMode = false;
        this.loadSuppliers();
      },
      error: (error) => {
        console.error(error);
        alert('Unable to update supplier.');
      }
    });
  }

  deleteSupplier(id: number): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this supplier?'
    );

    if (!confirmDelete) {
      return;
    }

    this.supplierService.deleteSupplier(id).subscribe({
      next: () => {
        alert('Supplier deleted successfully!');
        this.loadSuppliers();
      },
      error: (error) => {
        console.error('Delete Supplier Error:', error);

        alert(
          'Status: ' + error.status +
          '\nError: ' +
          (error.error?.message ||
            error.error?.title ||
            'Unknown error')
        );
      }
    });
  }
}
