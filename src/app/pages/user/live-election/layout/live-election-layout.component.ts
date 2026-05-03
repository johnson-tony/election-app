import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-live-election-layout',
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './live-election-layout.component.html',
  styleUrls: ['./live-election-layout.component.css']
})
export class LiveElectionLayoutComponent {
  sidebarOpen = false;

  menuItems = [
    { label: 'Live Elections', path: '/live', icon: '📺' },
    { label: 'Past Results', path: '/past-results', icon: '📜' },
    { label: 'Home', path: '/', icon: '🏠' },
  ];

  constructor(private router: Router) {}

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
}