import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

interface CandidatePoll {
  id: number;
  name: string;
  party: string;
  partySymbol: string;
  image: string;
  partyColor: string;
  votes: number;
  percentage: number;
  isLeading: boolean;
}

interface Constituency {
  id: number;
  name: string;
  district: string;
  state: string;
  candidates: CandidatePoll[];
  totalVotes: number;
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
  selector: 'app-constituency-live-poll',
  imports: [CommonModule],
  templateUrl: './constituency-live-poll.component.html',
})
export class ConstituencyLivePollComponent implements OnInit {
  election: Election | null = null;
  constituency: Constituency | null = null;

  // Mock data - in real app, fetch from service with live vote counts
  private electionsData: Election[] = [
    {
      id: 1,
      title: 'Tamil Nadu Assembly Election 2024',
      state: 'Tamil Nadu',
      year: 2024,
      type: 'MLA',
      constituencies: [
        {
          id: 1,
          name: 'Chennai North',
          district: 'Chennai',
          state: 'Tamil Nadu',
          totalVotes: 0, // will be calculated
          candidates: [
            { id: 1, name: 'Rajesh Kumar', party: 'DMK', partySymbol: '🌟', image: 'https://via.placeholder.com/100', partyColor: 'bg-blue-500', votes: 45230, percentage: 0, isLeading: false },
            { id: 2, name: 'Priya Sharma', party: 'AIADMK', partySymbol: '🦁', image: 'https://via.placeholder.com/100', partyColor: 'bg-green-500', votes: 52150, percentage: 0, isLeading: false },
            { id: 3, name: 'Amit Singh', party: 'BJP', partySymbol: '🌸', image: 'https://via.placeholder.com/100', partyColor: 'bg-orange-500', votes: 28320, percentage: 0, isLeading: false },
          ],
        },
        {
          id: 2,
          name: 'Chennai South',
          district: 'Chennai',
          state: 'Tamil Nadu',
          totalVotes: 0,
          candidates: [
            { id: 4, name: 'Vijay Patel', party: 'DMK', partySymbol: '🌟', image: 'https://via.placeholder.com/100', partyColor: 'bg-blue-500', votes: 48750, percentage: 0, isLeading: false },
            { id: 5, name: 'Sneha Reddy', party: 'AIADMK', partySymbol: '🦁', image: 'https://via.placeholder.com/100', partyColor: 'bg-green-500', votes: 42180, percentage: 0, isLeading: false },
            { id: 6, name: 'Ravi Kumar', party: 'INC', partySymbol: '🤝', image: 'https://via.placeholder.com/100', partyColor: 'bg-blue-600', votes: 28970, percentage: 0, isLeading: false },
          ],
        },
      ],
    },
    {
      id: 2,
      title: 'Karnataka Assembly Election 2024',
      state: 'Karnataka',
      year: 2024,
      type: 'MLA',
      constituencies: [
        {
          id: 6,
          name: 'Bangalore South',
          district: 'Bangalore',
          state: 'Karnataka',
          totalVotes: 0,
          candidates: [
            { id: 7, name: 'Arun Kumar', party: 'INC', partySymbol: '🤝', image: 'https://via.placeholder.com/100', partyColor: 'bg-blue-600', votes: 55800, percentage: 0, isLeading: false },
            { id: 8, name: 'Meera Joshi', party: 'BJP', partySymbol: '🌸', image: 'https://via.placeholder.com/100', partyColor: 'bg-orange-500', votes: 62900, percentage: 0, isLeading: false },
            { id: 9, name: 'Suresh Nair', party: 'JDS', partySymbol: '🚜', image: 'https://via.placeholder.com/100', partyColor: 'bg-green-600', votes: 25300, percentage: 0, isLeading: false },
          ],
        },
      ],
    },
    {
      id: 3,
      title: 'Lok Sabha Election 2024',
      state: 'India',
      year: 2024,
      type: 'MP',
      constituencies: [
        {
          id: 11,
          name: 'Chennai Central',
          district: 'Chennai',
          state: 'Tamil Nadu',
          totalVotes: 0,
          candidates: [
            { id: 10, name: 'Suresh Nair', party: 'DMK', partySymbol: '🌟', image: 'https://via.placeholder.com/100', partyColor: 'bg-blue-500', votes: 65800, percentage: 0, isLeading: false },
            { id: 11, name: 'Kavita Rao', party: 'BJP', partySymbol: '🌸', image: 'https://via.placeholder.com/100', partyColor: 'bg-orange-500', votes: 72800, percentage: 0, isLeading: false },
            { id: 12, name: 'Ravi Kumar', party: 'INC', partySymbol: '🤝', image: 'https://via.placeholder.com/100', partyColor: 'bg-blue-600', votes: 43400, percentage: 0, isLeading: false },
          ],
        },
      ],
    },
  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const electionId = +this.route.snapshot.paramMap.get('electionId')!;
    const constituencyName = this.route.snapshot.paramMap.get('constituencyName')!;

    this.election = this.electionsData.find(e => e.id === electionId) || null;
    if (this.election) {
      this.constituency = this.election.constituencies.find(c => 
        c.name.toLowerCase() === constituencyName.toLowerCase()
      ) || null;
      if (this.constituency) {
        this.calculatePercentages();
      }
    }
  }

  private calculatePercentages() {
    if (!this.constituency) return;

    // Calculate total votes
    this.constituency.totalVotes = this.constituency.candidates.reduce((sum, c) => sum + c.votes, 0);

    // Calculate percentages
    this.constituency.candidates.forEach(candidate => {
      candidate.percentage = Math.round((candidate.votes / this.constituency!.totalVotes) * 100 * 100) / 100; // 2 decimal places
    });

    // Find leading candidate
    const maxVotes = Math.max(...this.constituency.candidates.map(c => c.votes));
    this.constituency.candidates.forEach(candidate => {
      candidate.isLeading = candidate.votes === maxVotes;
    });
  }

  goBack() {
    if (this.election) {
      this.router.navigate(['/election', this.election.id]);
    }
  }

  trackByCandidate(index: number, candidate: CandidatePoll): number {
    return candidate.id;
  }
}