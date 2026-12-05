
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {
  pageTitle = 'Data Binding';
  skillName = 'Angular';
  skillLevel = 40;

  visitorName = '';
  message = 'Welcome to my Data Binding page!';

  decreaseLevel(): void {
    if (this.skillLevel > 0) {
      this.skillLevel = Math.max(0, this.skillLevel - 10);
    }
  }

  increaseLevel(): void {
    if (this.skillLevel < 100) {
      this.skillLevel = Math.min(100, this.skillLevel + 10);
    }
  }
}
