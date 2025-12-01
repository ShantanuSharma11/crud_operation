import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-product',
  imports: [FormsModule,CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  constructor(private router: Router) {}

onSubmit(form: any) {
  if (form.invalid) {
    Object.values(form.controls).forEach((control: any) => {
      control.markAsTouched();
    });
    return;
  }
  let oldData = JSON.parse(localStorage.getItem('products') || '[]');
  oldData.push(form);
  localStorage.setItem('products', JSON.stringify(oldData));

  console.log("Saved:", oldData);
  this.router.navigate(['/show']);
}
}  
