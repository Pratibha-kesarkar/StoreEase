
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent implements OnInit {

  categories: any[] = [];
  errorMessage = '';

  showForm = false;
  isEditMode = false;
  selectedCategoryId = 0;

  category = {
    categoryName: '',
    description: '',
    isActive: true
  };

  constructor(private categoryService: CategoryService) { }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.errorMessage = '';
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Unable to load categories.';
      }
    });
  }

  openAddForm(): void {
    this.showForm = true;
    this.isEditMode = false;

    this.category = {
      categoryName: '',
      description: '',
      isActive: true
    };
  }

  cancelForm(): void {
    this.showForm = false;
  }

  addCategory(): void {

    if (!this.category.categoryName.trim()) {
      alert('Please enter category name.');
      return;
    }

    this.categoryService.addCategory(this.category).subscribe({
      next: () => {
        alert('Category added successfully!');
        this.showForm = false;
        this.loadCategories();
      },
      error: (error) => {
        console.error(error);
        alert('Unable to add category.');
      }
    });
  }

  editCategory(item: any): void {

    this.showForm = true;
    this.isEditMode = true;
    this.selectedCategoryId = item.categoryId;

    this.category = {
      categoryName: item.categoryName,
      description: item.description,
      isActive: item.isActive
    };
  }

  updateCategory(): void {

    this.categoryService.updateCategory(
      this.selectedCategoryId,
      {
        ...this.category,
        categoryId: this.selectedCategoryId
      }
    ).subscribe({
      next: () => {
        alert('Category updated successfully!');
        this.showForm = false;
        this.isEditMode = false;
        this.loadCategories();
      },
      error: (error) => {
        console.error(error);
        alert('Unable to update category.');
      }
    });
  }

  deleteCategory(id: number): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this category?'
    );

    if (!confirmDelete) {
      return;
    }

    this.categoryService.deleteCategory(id).subscribe({
      next: () => {
        alert('Category deleted successfully!');
        this.loadCategories();
      },
      error: (error) => {
        console.error('Delete Category Error:', error);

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
