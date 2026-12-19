import { Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ProductsComponent } from './pages/products/products.component';
import { CategoriesComponent } from './pages/categories/categories.component';
import { SuppliersComponent } from './pages/suppliers/suppliers.component';
import { PurchasesComponent } from './pages/purchases/purchases.component';
import { SalesComponent } from './pages/sales/sales.component';

export const routes: Routes = [
    { path: '', component: DashboardComponent },
    { path: 'products', component: ProductsComponent },
    { path: 'categories', component: CategoriesComponent },
    { path: 'suppliers', component: SuppliersComponent },
    { path: 'purchases', component: PurchasesComponent },
    { path: 'sales', component: SalesComponent },
    { path: '**', redirectTo: '' }
];