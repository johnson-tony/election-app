import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Election {
  id: number;
  title: string;
  state: string;
  year: number;
  type: 'MP' | 'MLA';
  status: 'COMPLETED';
}

@Component({
  standalone: true,
  selector: 'app-result',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './result.component.html',
})
export class ResultComponent {
  elections: Election[] = [
    {
      id: 1,
      title: 'Tamil Nadu Assembly Election 2021',
      state: 'Tamil Nadu',
      year: 2021,
      type: 'MLA',
      status: 'COMPLETED',
    },
    {
      id: 2,
      title: 'Karnataka Assembly Election 2023',
      state: 'Karnataka',
      year: 2023,
      type: 'MLA',
      status: 'COMPLETED',
    },
    {
      id: 3,
      title: 'Lok Sabha Election 2019',
      state: 'India',
      year: 2019,
      type: 'MP',
      status: 'COMPLETED',
    },
    {
      id: 4,
      title: 'Maharashtra Assembly Election 2019',
      state: 'Maharashtra',
      year: 2019,
      type: 'MLA',
      status: 'COMPLETED',
    },
  ];

  filteredElections: Election[] = [...this.elections];

  nameSearch = '';
  selectedYear = '';
  selectedState = '';

  get uniqueYears(): number[] {
    return [...new Set(this.elections.map(e => e.year))].sort((a, b) => b - a);
  }

  get uniqueStates(): string[] {
    return [...new Set(this.elections.map(e => e.state))];
  }

  filterElections() {
    this.filteredElections = this.elections.filter(election => {
      const matchesName = !this.nameSearch || election.title.toLowerCase().includes(this.nameSearch.toLowerCase());
      const matchesYear = !this.selectedYear || election.year === +this.selectedYear;
      const matchesState = !this.selectedState || election.state === this.selectedState;
      return matchesName && matchesYear && matchesState;
    });
  }

  onFilterChange() {
    this.filterElections();
  }
}
