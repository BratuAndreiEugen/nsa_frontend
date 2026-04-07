import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomerService, Customer, Order } from '../../services/customer.service';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customers.component.html'
})
export class CustomersComponent implements OnInit {
  private customerService = inject(CustomerService);

  customers: Customer[] = [];
  selectedCustomer: Customer | null = null;
  orders: Order[] = [];

  isAddCustomerModalOpen = false;
  isUpdateCustomerModalOpen = false;
  isAddOrderModalOpen = false;
  isUpdateOrderModalOpen = false;

  newCustomer: Omit<Customer, 'id'> = {
    fullName: '',
    email: '',
    address: '',
    phoneNumber: '',
    type: 'NEW',
    registrationDate: new Date().toISOString().split('T')[0]
  };

  currentCustomer: Customer | null = null;

  newOrder: Omit<Order, 'id'> = {
    purchaseDate: new Date().toISOString().slice(0, 16),
    paymentType: 'CARD',
    satisfaction: 10,
    hasWarranty: true,
    product: '',
    customer: { id: '' }
  };

  currentOrder: Order | null = null;

  ngOnInit() {
    this.loadCustomers();
  }

  loadCustomers() {
    this.customerService.getCustomers().subscribe(data => {
      this.customers = data;
    });
  }

  selectCustomer(customer: Customer) {
    if (this.selectedCustomer?.id === customer.id) {
      this.selectedCustomer = null;
      this.orders = [];
    } else {
      this.selectedCustomer = customer;
      this.loadOrders(customer.id);
    }
  }

  loadOrders(customerId: string) {
    this.customerService.getOrders(customerId).subscribe(data => {
      this.orders = data;
    });
  }

  // Customer methods
  openAddCustomerModal() {
    this.isAddCustomerModalOpen = true;
  }

  closeAddCustomerModal() {
    this.isAddCustomerModalOpen = false;
  }

  addCustomer() {
    this.customerService.addCustomer(this.newCustomer).subscribe(() => {
      this.loadCustomers();
      this.closeAddCustomerModal();
    });
  }

  openUpdateCustomerModal(customer: Customer) {
    this.currentCustomer = { ...customer };
    this.isUpdateCustomerModalOpen = true;
  }

  closeUpdateCustomerModal() {
    this.isUpdateCustomerModalOpen = false;
    this.currentCustomer = null;
  }

  updateCustomer() {
    if (this.currentCustomer) {
      this.customerService.updateCustomer(this.currentCustomer.id, this.currentCustomer).subscribe(() => {
        this.loadCustomers();
        this.closeUpdateCustomerModal();
      });
    }
  }

  deleteCustomer(id: string) {
    if (confirm('Are you sure you want to delete this customer?')) {
      this.customerService.deleteCustomer(id).subscribe(() => {
        this.loadCustomers();
      });
    }
  }

  // Order methods
  openAddOrderModal() {
    if (this.selectedCustomer) {
      this.newOrder.customer.id = this.selectedCustomer.id;
      this.isAddOrderModalOpen = true;
    }
  }

  closeAddOrderModal() {
    this.isAddOrderModalOpen = false;
  }

  addOrder() {
    this.customerService.addOrder(this.newOrder).subscribe(() => {
      if (this.selectedCustomer) {
        this.loadOrders(this.selectedCustomer.id);
      }
      this.closeAddOrderModal();
    });
  }

  openUpdateOrderModal(order: Order) {
    this.currentOrder = { ...order };
    this.isUpdateOrderModalOpen = true;
  }

  closeUpdateOrderModal() {
    this.isUpdateOrderModalOpen = false;
    this.currentOrder = null;
  }

  updateOrder() {
    if (this.currentOrder) {
      this.customerService.updateOrder(this.currentOrder.id, this.currentOrder).subscribe(() => {
        if (this.selectedCustomer) {
          this.loadOrders(this.selectedCustomer.id);
        }
        this.closeUpdateOrderModal();
      });
    }
  }

  deleteOrder(id: string) {
    if (confirm('Are you sure you want to delete this order?')) {
      this.customerService.deleteOrder(id).subscribe(() => {
        if (this.selectedCustomer) {
          this.loadOrders(this.selectedCustomer.id);
        }
      });
    }
  }
}
