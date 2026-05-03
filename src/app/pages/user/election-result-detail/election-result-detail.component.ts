import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Constituency {
  id: number;
  name: string;
  district: string;
  state: string;
}

interface Election {
  id: number;
  title: string;
  state: string;
  year: number;
  type: 'MP' | 'MLA';
  constituencies: Constituency[];
}

@Component({
  standalone: true,
  selector: 'app-election-result-detail',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './election-result-detail.component.html',
})
export class ElectionResultDetailComponent implements OnInit {
  election: Election | null = null;
  filteredConstituencies: Constituency[] = [];
  searchTerm = '';
  selectedDistrict = '';

  // Mock data - in real app, fetch from service
  private electionsData: Election[] = [
    {
      id: 1,
      title: 'Tamil Nadu Assembly Election 2021',
      state: 'Tamil Nadu',
      year: 2021,
      type: 'MLA',
      constituencies: [
        { id: 1, name: 'Chennai North', district: 'Chennai', state: 'Tamil Nadu' },
        { id: 2, name: 'Chennai South', district: 'Chennai', state: 'Tamil Nadu' },
        { id: 3, name: 'Madurai Central', district: 'Madurai', state: 'Tamil Nadu' },
        { id: 4, name: 'Coimbatore North', district: 'Coimbatore', state: 'Tamil Nadu' },
        { id: 5, name: 'Tiruchirappalli West', district: 'Tiruchirappalli', state: 'Tamil Nadu' },
      ],
    },
    {
      id: 2,
      title: 'Karnataka Assembly Election 2023',
      state: 'Karnataka',
      year: 2023,
      type: 'MLA',
      constituencies: [
        { id: 6, name: 'Bangalore South', district: 'Bangalore', state: 'Karnataka' },
        { id: 7, name: 'Mysore', district: 'Mysore', state: 'Karnataka' },
        { id: 8, name: 'Hubli-Dharwad Central', district: 'Dharwad', state: 'Karnataka' },
        { id: 9, name: 'Mangalore', district: 'Dakshina Kannada', state: 'Karnataka' },
        { id: 10, name: 'Belgaum', district: 'Belgaum', state: 'Karnataka' },
      ],
    },
    {
      id: 3,
      title: 'Lok Sabha Election 2019',
      state: 'India',
      year: 2019,
      type: 'MP',
      constituencies: [
        { id: 11, name: 'Chennai Central', district: 'Chennai', state: 'Tamil Nadu' },
        { id: 12, name: 'Bangalore North', district: 'Bangalore', state: 'Karnataka' },
        { id: 13, name: 'Mumbai North', district: 'Mumbai', state: 'Maharashtra' },
        { id: 14, name: 'Delhi North', district: 'Delhi', state: 'Delhi' },
        { id: 15, name: 'Kolkata North', district: 'Kolkata', state: 'West Bengal' },
      ],
    },
    {
      id: 4,
      title: 'Maharashtra Assembly Election 2019',
      state: 'Maharashtra',
      year: 2019,
      type: 'MLA',
      constituencies: [
        { id: 16, name: 'Mumbai South', district: 'Mumbai', state: 'Maharashtra' },
        { id: 17, name: 'Pune Cantonment', district: 'Pune', state: 'Maharashtra' },
        { id: 18, name: 'Nagpur South West', district: 'Nagpur', state: 'Maharashtra' },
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
    this.router.navigate(['/results']);
  }
}