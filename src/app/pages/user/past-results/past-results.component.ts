import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ElectionResult {
  id?: number;
  year: number;
  state: string;
  constituency_name: string;
  constituency_type: string;
  district_name: string;
  candidate_name: string;
  party_name: string;
  party_id: string | number;
  gender: string;
  age: number;
  votes: number;
  total_valid_votes: number;
  total_electors: number;
  vote_share_percentage: number;
  margin: number;
  position: number;
  turnout_percentage: number;
  status: string;
  created_at?: string;
}

interface GroupedResult {
  id: string;
  year: number;
  state: string;
  constituency_name: string;
  district_name: string;
  constituency_type: string;
  total_valid_votes: number;
  total_electors: number;
  turnout_percentage: number;
  candidates: ElectionResult[];
  winner: ElectionResult | null;
  expanded?: boolean;
}

interface ChartSlice {
  d: string;
  fill: string;
}

@Component({
  selector: 'app-past-results',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './past-results.component.html',
  styleUrls: ['./past-results.component.css']
})
export class PastResultsComponent implements OnInit {
  allResults: ElectionResult[] = [];
  groupedResults: GroupedResult[] = [];
  filteredResults: GroupedResult[] = [];

  // Filters
  years: number[] = [];
  states: string[] = [];
  constituencyTypes: string[] = [];
  statuses: string[] = [];

  selectedYear: string = '';
  selectedState: string = '';
  selectedType: string = '';
  selectedStatus: string = '';
  constituencySearch: string = '';
  districtSearch: string = '';

  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    fetch('/tn-2021.json')
      .then(response => {
        if (!response.ok) {
          throw new Error('Unable to load past results data.');
        }
        return response.json();
      })
      .then((data: ElectionResult[]) => {
        this.allResults = data;
        this.processResults();
        this.extractFilterOptions();
        this.filterResults();
      })
      .catch(error => {
        console.error(error);
        this.errorMessage = 'Failed to load past results. Please refresh the page.';
      })
      .finally(() => {
        this.loading = false;
      });
  }

  processResults(): void {
    const groups: { [key: string]: GroupedResult } = {};

    this.allResults.forEach(res => {
      const key = `${res.year}-${res.state}-${res.constituency_name}-${res.constituency_type}`;
      if (!groups[key]) {
        groups[key] = {
          id: key,
          year: res.year,
          state: res.state,
          constituency_name: res.constituency_name,
          district_name: res.district_name,
          constituency_type: res.constituency_type,
          total_valid_votes: res.total_valid_votes,
          total_electors: res.total_electors,
          turnout_percentage: res.turnout_percentage,
          candidates: [],
          winner: null as any,
          expanded: false
        };
      }
      groups[key].candidates.push(res);
      if (res.position === 1) {
        groups[key].winner = res;
      }
    });

    Object.values(groups).forEach(group => {
      group.candidates.sort((a, b) => a.position - b.position);
    });

    this.groupedResults = Object.values(groups);
  }

  extractFilterOptions(): void {
    this.years = Array.from(new Set(this.allResults.map(r => r.year))).sort((a, b) => b - a);
    this.states = Array.from(new Set(this.allResults.map(r => r.state))).sort();
    this.statuses = Array.from(new Set(this.allResults.map(r => r.status))).sort();
  }

  filterResults(): void {
    this.filteredResults = this.groupedResults.filter(group => {
      const matchYear = !this.selectedYear || group.year.toString() === this.selectedYear;
      const matchState = !this.selectedState || group.state === this.selectedState;
      const matchType = !this.selectedType || group.constituency_type === this.selectedType;
      const matchConstituency = !this.constituencySearch || 
        group.constituency_name.toLowerCase().includes(this.constituencySearch.toLowerCase());
      const matchDistrict = !this.districtSearch || 
        group.district_name.toLowerCase().includes(this.districtSearch.toLowerCase());
      const matchStatus = !this.selectedStatus || group.candidates.some(c => c.status === this.selectedStatus);
      
      return matchYear && matchState && matchType && matchConstituency && matchDistrict && matchStatus;
    });
  }

  toggleExpand(result: GroupedResult): void {
    result.expanded = !result.expanded;
  }

  getPieChartSlices(candidates: ElectionResult[]): ChartSlice[] {
    let cumulativePercent = 0;
    const colors = ['#f43f5e', '#fb7185', '#fda4af', '#fecdd3', '#fff1f2'];

    return candidates.map((c, i) => {
      const startPercent = cumulativePercent;
      cumulativePercent += c.vote_share_percentage;
      const endPercent = cumulativePercent;
      
      const start = this.getCoordinatesForPercent(startPercent);
      const end = this.getCoordinatesForPercent(endPercent);
      
      const largeArcFlag = c.vote_share_percentage > 50 ? 1 : 0;
      const color = colors[i % colors.length];
      
      return {
        d: `M 1 1 L ${start.x} ${start.y} A 1 1 0 ${largeArcFlag} 1 ${end.x} ${end.y} Z`,
        fill: color
      };
    });
  }

  private getCoordinatesForPercent(percent: number) {
    const x = Math.cos(2 * Math.PI * (percent / 100));
    const y = Math.sin(2 * Math.PI * (percent / 100));
    return { x: x + 1, y: y + 1 };
  }

  getBarHeight(votes: number, candidates: ElectionResult[]): number {
    const maxVotes = Math.max(...candidates.map(c => c.votes));
    return (votes / maxVotes) * 100;
  }
}
