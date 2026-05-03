import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Constituency {
  id: number;
  name: string;
  district: string;
  state: string;
  type: 'Parliament' | 'Assembly';
}

export interface LiveElectionDetail {
  id: number;
  title: string;
  state: string;
  year: number;
  type: 'MP' | 'MLA';
  constituencies: Constituency[];
}

@Component({
  standalone: true,
  selector: 'app-election-detail',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './election-detail.component.html',
  styleUrls: ['./election-detail.component.css']
})
export class ElectionDetailComponent implements OnInit {
  election: LiveElectionDetail | null = null;
  filteredConstituencies: Constituency[] = [];
  searchTerm = '';
  selectedDistrict = '';

  private electionsData: LiveElectionDetail[] = [
    {
      id: 1,
      title: 'Tamil Nadu Assembly Election 2024',
      state: 'Tamil Nadu',
      year: 2024,
      type: 'MLA',
      constituencies: [
        { id: 1, name: 'Chennai North', district: 'Chennai', state: 'Tamil Nadu', type: 'Assembly' },
        { id: 2, name: 'Chennai South', district: 'Chennai', state: 'Tamil Nadu', type: 'Assembly' },
        { id: 3, name: 'Madurai Central', district: 'Madurai', state: 'Tamil Nadu', type: 'Assembly' },
        { id: 4, name: 'Coimbatore North', district: 'Coimbatore', state: 'Tamil Nadu', type: 'Assembly' },
      ],
    },
    {
      id: 2,
      title: 'Karnataka Assembly Election 2024',
      state: 'Karnataka',
      year: 2024,
      type: 'MLA',
      constituencies: [
        { id: 6, name: 'Bangalore South', district: 'Bangalore', state: 'Karnataka', type: 'Assembly' },
        { id: 7, name: 'Mysore', district: 'Mysore', state: 'Karnataka', type: 'Assembly' },
      ],
    },
    {
      id: 3,
      title: 'Lok Sabha Election 2024',
      state: 'India',
      year: 2024,
      type: 'MP',
      constituencies: [
        { id: 11, name: 'Chennai Central', district: 'Chennai', state: 'Tamil Nadu', type: 'Parliament' },
        { id: 12, name: 'Bangalore North', district: 'Bangalore', state: 'Karnataka', type: 'Parliament' },
      ],
    },
  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const electionName = this.route.snapshot.paramMap.get('electionName');
    if (electionName) {
      this.election = this.electionsData.find(e => 
        e.title.toLowerCase() === electionName.toLowerCase()
      ) || this.electionsData[0];
    } else {
      this.election = this.electionsData[0];
    }
    
    if (this.election) {
      this.filteredConstituencies = [...this.election.constituencies];
    }
  }

  get uniqueDistricts(): string[] {
    if (!this.election) return [];
    return [...new Set(this.election.constituencies.map(c => c.district))];
  }

  filterConstituencies() {
    if (!this.election) return;
    this.filteredConstituencies = this.election.constituencies.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesDistrict = !this.selectedDistrict || c.district === this.selectedDistrict;
      return matchesSearch && matchesDistrict;
    });
  }

  onSearchChange() {
    this.filterConstituencies();
  }

  onDistrictChange() {
    this.filterConstituencies();
  }

  goBack() {
    this.router.navigate(['/live']);
  }
}
