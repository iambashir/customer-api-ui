import { Routes } from '@angular/router';
import { CustomerListComponent } from './features/customer/components/list/customer-list.component';
import { CustomerFormComponent } from './features/customer/components/form/customer-form.component';
import { CustomerDetailsComponent } from './features/customer/components/details/customer-details.component';

export const routes: Routes = [
  { path: 'customer', component: CustomerListComponent, title: 'Customers' },
  { path: 'customer/create', component: CustomerFormComponent, title: 'Create Customer' },
  { path: 'customer/edit/:id', component: CustomerFormComponent, title: 'Edit Customer' },
  { path: 'customer/:id', component: CustomerDetailsComponent, title: 'Customer Details' },
  { path: '', redirectTo: '/customer', pathMatch: 'full' },
  { path: '**', redirectTo: '/customer' }
];