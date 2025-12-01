import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-edit',
  imports: [FormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.css',
})
export class Edit {
 formData: any = {
    title: "",
    location: "",
    price: "",
    description: ""
  };

  editIndex: number = -1;

  constructor(private router: Router) {}

  ngOnInit() {
    this.editIndex = Number(localStorage.getItem("editIndex"));
    this.formData = JSON.parse(localStorage.getItem("editData") || '{}');
  }

  updateProduct() {
    let allProducts = JSON.parse(localStorage.getItem("products") || "[]");

    allProducts[this.editIndex] = this.formData;

    localStorage.setItem("products", JSON.stringify(allProducts));

    localStorage.removeItem("editIndex");
    localStorage.removeItem("editData");

    this.router.navigate(['/show']);
  }
}