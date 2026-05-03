import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-admin-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
})
export class AdminDashboardComponent {
  stats = {
    elections: 5,
    constituencies: 25,
    candidates: 150,
    parties: 8,
  };
}
