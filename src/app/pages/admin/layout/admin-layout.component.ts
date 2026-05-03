import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-admin-layout',
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css']
})
export class AdminLayoutComponent {
  sidebarOpen = false;
  adminName = 'Admin User';

  menuItems = [
    { label: 'Dashboard', path: '/admin', icon: '📊' },
    { label: 'Elections', path: '/admin/elections', icon: '🗳️' },
    { label: 'Constituencies', path: '/admin/constituencies', icon: '🏛️' },
    { label: 'Candidates', path: '/admin/candidates', icon: '👤' },
    { label: 'Parties', path: '/admin/parties', icon: '🎭' },
    { label: 'Past Results', path: '/admin/past-results', icon: '📜' },
  ];

  constructor(private router: Router) {}

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  logout() {
    this.router.navigate(['/admin/login']);
  }
}
