import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Candidate {
  id: number;
  name: string;
  party: string;
  partySymbol: string; // placeholder or image URL
  image: string; // placeholder
  partyColor: string;
}

interface Constituency {
  id: number;
  name: string;
  district: string;
  state: string;
  candidates: Candidate[];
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
  selector: 'app-user-candidates',
  imports: [CommonModule],
  templateUrl: './candidates.component.html',
})
export class UserCandidatesComponent implements OnInit {
  election: Election | null = null;
  constituency: Constituency | null = null;

  // Mock data - in real app, fetch from service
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
          candidates: [
            { id: 1, name: 'Rajesh Kumar', party: 'DMK', partySymbol: '🌟', image: 'https://via.placeholder.com/100', partyColor: 'bg-blue-500' },
            { id: 2, name: 'Priya Sharma', party: 'AIADMK', partySymbol: '🦁', image: 'https://via.placeholder.com/100', partyColor: 'bg-green-500' },
            { id: 3, name: 'Amit Singh', party: 'BJP', partySymbol: '🌸', image: 'https://via.placeholder.com/100', partyColor: 'bg-orange-500' },
          ],
        },
        {
          id: 2,
          name: 'Chennai South',
          district: 'Chennai',
          state: 'Tamil Nadu',
          candidates: [
            { id: 4, name: 'Vijay Patel', party: 'DMK', partySymbol: '🌟', image: 'https://via.placeholder.com/100', partyColor: 'bg-blue-500' },
            { id: 5, name: 'Sneha Reddy', party: 'AIADMK', partySymbol: '🦁', image: 'https://via.placeholder.com/100', partyColor: 'bg-green-500' },
          ],
        },
        // Add more as needed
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
          candidates: [
            { id: 6, name: 'Arun Kumar', party: 'INC', partySymbol: '🤝', image: 'https://via.placeholder.com/100', partyColor: 'bg-blue-600' },
            { id: 7, name: 'Meera Joshi', party: 'BJP', partySymbol: '🌸', image: 'https://via.placeholder.com/100', partyColor: 'bg-orange-500' },
          ],
        },
        // Add more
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
          candidates: [
            { id: 8, name: 'Suresh Nair', party: 'DMK', partySymbol: '🌟', image: 'https://via.placeholder.com/100', partyColor: 'bg-blue-500' },
            { id: 9, name: 'Kavita Rao', party: 'BJP', partySymbol: '🌸', image: 'https://via.placeholder.com/100', partyColor: 'bg-orange-500' },
            { id: 10, name: 'Ravi Kumar', party: 'INC', partySymbol: '🤝', image: 'https://via.placeholder.com/100', partyColor: 'bg-blue-600' },
          ],
        },
        // Add more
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
    }
  }

  goBack() {
    if (this.election) {
      this.router.navigate(['/election', this.election.id]);
    }
  }
}