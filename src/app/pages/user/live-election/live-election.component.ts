import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

export interface LiveElection {
  id: number;
  title: string;
  state: string;
  year: number;
  type: 'MP' | 'MLA';
  status: 'LIVE';
}

@Component({
  selector: 'app-live-election',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './live-election.component.html',
  styleUrls: ['./live-election.component.css']
})
export class LiveElectionComponent implements OnInit {
  elections: LiveElection[] = [
    {
      id: 1,
      title: 'Tamil Nadu Assembly Election 2024',
      state: 'Tamil Nadu',
      year: 2024,
      type: 'MLA',
      status: 'LIVE',
    },
    {
      id: 2,
      title: 'Karnataka Assembly Election 2024',
      state: 'Karnataka',
      year: 2024,
      type: 'MLA',
      status: 'LIVE',
    },
    {
      id: 3,
      title: 'Lok Sabha Election 2024',
      state: 'India',
      year: 2024,
      type: 'MP',
      status: 'LIVE',
    },
  ];

  searchTerm: string = '';
  filteredElections: LiveElection[] = [];

  ngOnInit(): void {
    this.filterElections();
  }

  filterElections(): void {
    this.filteredElections = this.elections.filter(e => 
      e.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      e.state.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}
