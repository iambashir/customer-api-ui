import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';   // ← RouterLink add kora hoyeche
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],   // ← RouterLink add kora hoyeche
  templateUrl: './customer-form.component.html'
})
export class CustomerFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  customerId?: number;
  loading = false;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private customerService: CustomerService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      phoneNumber: ['', [Validators.required, Validators.minLength(10)]],
      email: ['', [Validators.required, Validators.email]],
      birthDate: ['', Validators.required],
      salary: [0, [Validators.required, Validators.min(0)]],
      maritalStatus: [false],
      gender: ['', Validators.required],
      city: ['', Validators.required],
      zipCode: [0, [Validators.required, Validators.min(0)]],
      address: ['', [Validators.required, Validators.maxLength(200)]]
    });

    this.customerId = Number(this.route.snapshot.paramMap.get('id'));
    this.isEdit = !!this.customerId;

    if (this.isEdit && this.customerId) {
      this.loading = true;
      this.customerService.getById(this.customerId).subscribe({
        next: (customer) => {
          this.form.patchValue(customer);
          this.loading = false;
        },
        error: () => this.router.navigate(['/customer'])
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;
    const data = this.form.value;

    const obs$ = this.isEdit && this.customerId
      ? this.customerService.update(this.customerId, data)
      : this.customerService.create(data);

    obs$.subscribe({
      next: () => {
        this.router.navigate(['/customer']);
      },
      error: (err) => {
        alert(err.message);
        this.submitting = false;
      }
    });
  }
}