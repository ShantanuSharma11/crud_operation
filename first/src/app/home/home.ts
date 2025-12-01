import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, FormSubmittedEvent } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-home',
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
features = [
    { title: 'Add Tasks', desc: 'Quickly add your daily tasks in one click.' },
    { title: 'Edit & Delete', desc: 'Edit or remove tasks anytime with ease.' },
    { title: 'Track Progress', desc: 'Mark tasks as completed and stay productive.' }
  ];
}
