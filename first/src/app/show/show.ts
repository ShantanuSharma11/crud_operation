import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-show',
  imports: [CommonModule],
  templateUrl: './show.html',
  styleUrl: './show.css',
})
export class Show {
  constructor(private router: Router) {}

 Products: any[] = [];

ngOnInit() {
  this.Products = JSON.parse(localStorage.getItem('products') || '[]');
}

clearAll() {
  localStorage.removeItem('products');
  this.Products = [];
}

deleteProduct(index: number) {
  this.Products.splice(index, 1);
  localStorage.setItem('products', JSON.stringify(this.Products));
}

editProduct(item: any, index: number) {
  localStorage.setItem("editIndex", index.toString());
  localStorage.setItem("editData", JSON.stringify(item));

  this.router.navigate(['/edit']);
}


}
