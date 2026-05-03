import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

export interface DetailedCandidateResult {
  id: number;
  candidate_name: string;
  party_name: string;
  party_id: number;
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  votes: number;
  vote_share_percentage: number;
  margin: number;
  position: number;
  status: string;
  isExpanded?: boolean;
}

export interface DetailedConstituencyResult {
  id: number;
  election_name: string;
  name: string;
  district_name: string;
  state: string;
  year: number;
  constituency_type: 'Parliament' | 'Assembly';
  total_valid_votes: number;
  total_electors: number;
  turnout_percentage: number;
  candidates: DetailedCandidateResult[];
}

@Component({
  standalone: true,
  selector: 'app-constituency-result',
  imports: [CommonModule],
  templateUrl: './constituency-result.component.html',
  styleUrls: ['./constituency-result.component.css']
})
export class ConstituencyResultComponent implements OnInit {
  constituency: DetailedConstituencyResult | null = null;

  // Mock data representing the election_results table structure (20 columns)
  private archiveData: DetailedConstituencyResult[] = [
    {
      id: 1,
      election_name: 'Tamil Nadu Assembly Election 2021',
      name: 'Chennai North',
      district_name: 'Chennai',
      state: 'Tamil Nadu',
      year: 2021,
      constituency_type: 'Assembly',
      total_valid_votes: 125000,
      total_electors: 165000,
      turnout_percentage: 75.75,
      candidates: [
        {
          id: 1,
          candidate_name: 'Priya Sharma',
          party_name: 'AIADMK',
          party_id: 102,
          gender: 'Female',
          age: 42,
          votes: 52000,
          vote_share_percentage: 41.6,
          margin: 7000,
          position: 1,
          status: 'Completed',
          isExpanded: false
        },
        {
          id: 2,
          candidate_name: 'Rajesh Kumar',
          party_name: 'DMK',
          party_id: 101,
          gender: 'Male',
          age: 51,
          votes: 45000,
          vote_share_percentage: 36.0,
          margin: 0,
          position: 2,
          status: 'Completed',
          isExpanded: false
        },
        {
          id: 3,
          candidate_name: 'Amit Singh',
          party_name: 'BJP',
          party_id: 103,
          gender: 'Male',
          age: 38,
          votes: 28000,
          vote_share_percentage: 22.4,
          margin: 0,
          position: 3,
          status: 'Completed',
          isExpanded: false
        }
      ]
    }
  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const electionName = this.route.snapshot.paramMap.get('electionName');
    const constituencyName = this.route.snapshot.paramMap.get('constituencyName');
    
    if (electionName && constituencyName) {
      this.constituency = this.archiveData.find(c => 
        c.election_name.toLowerCase() === electionName.toLowerCase() &&
        c.name.toLowerCase() === constituencyName.toLowerCase()
      ) || this.archiveData[0];
    } else {
      this.constituency = this.archiveData[0];
    }
  }

  toggleCandidate(candidate: DetailedCandidateResult) {
    candidate.isExpanded = !candidate.isExpanded;
  }

  goBack() {
    this.router.navigate(['/results']);
  }
}
