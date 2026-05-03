import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
interface Candidate {
  id: number;
  name: string;
  party: string;
  symbol: string;
  image: string;
  age: number;
  status: string;
}
export interface VoteData {
  id: string;
  electionName: string;
  constituencyName: string;
  candidateId: number;
  candidateName: string;
  party: string;
  timestamp: string;
  voterName: string;
  voterAge: number;
  voterIdNumber: string;
}

@Component({
  selector: 'app-live-voting',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './live-voting.component.html',
  styleUrls: ['./live-voting.component.css']
})
export class LiveVotingComponent implements OnInit {
  electionId: number = 0;
  constituencyId: number = 0;
  constituencyName: string = 'Chennai North';
  electionName: string = 'Tamil Nadu Assembly Election 2024';

  candidates: Candidate[] = [
    { id: 1, name: 'Rajesh Kumar', party: 'DMK', symbol: '🌟', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh', age: 45, status: 'Active' },
    { id: 2, name: 'Priya Sharma', party: 'AIADMK', symbol: '🦁', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya', age: 38, status: 'Active' },
    { id: 3, name: 'Amit Patel', party: 'BJP', symbol: '🌸', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit', age: 52, status: 'Active' },
    { id: 4, name: 'Deepa Singh', party: 'INC', symbol: '🤝', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Deepa', age: 41, status: 'Active' },
  ];

  hasVoted: boolean = false;
  selectedCandidateId: number | null = null;
  expandedCandidateId: number | null = null;
  showSuccess: boolean = false;
  showVoteModal: boolean = false;
  selectedCandidate: Candidate | null = null;
  voterName: string = '';
  voterAge: number | null = null;
  voterIdNumber: string = '';
  isSubmitting: boolean = false;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    const electionName = this.route.snapshot.paramMap.get('electionName');
    const constituencyName = this.route.snapshot.paramMap.get('constituencyName');
    
    if (electionName) this.electionName = electionName;
    if (constituencyName) this.constituencyName = constituencyName;
  }

  toggleDetails(candidateId: number): void {
    if (this.expandedCandidateId === candidateId) {
      this.expandedCandidateId = null;
      return;
    }
    this.expandedCandidateId = candidateId;
  }

  openVoteForm(candidate: Candidate): void {
    if (this.hasVoted) return;
    this.selectedCandidate = candidate;
    this.selectedCandidateId = candidate.id;
    this.voterName = '';
    this.showVoteModal = true;
  }

  confirmVote(): void {
    if (!this.selectedCandidate) return;

    this.isSubmitting = true;

    // Simulate API call delay
    setTimeout(() => {
      // Create vote data
      const voteData: VoteData = {
        id: Date.now().toString(),
        electionName: this.electionName,
        constituencyName: this.constituencyName,
        candidateId: this.selectedCandidate!.id,
        candidateName: this.selectedCandidate!.name,
        party: this.selectedCandidate!.party,
        timestamp: new Date().toISOString(),
        voterName: this.voterName || 'Anonymous',
        voterAge: this.voterAge || 0,
        voterIdNumber: this.voterIdNumber || 'N/A',
      };

      // Store in localStorage as JSON (temporary storage)
      const existingVotes = JSON.parse(localStorage.getItem('election_votes') || '[]');
      existingVotes.push(voteData);
      localStorage.setItem('election_votes', JSON.stringify(existingVotes));

      console.log('Vote stored:', voteData);
      console.log('All votes:', existingVotes);

      this.hasVoted = true;
      this.showVoteModal = false;
      this.showSuccess = true;
      this.isSubmitting = false;

      // Hide success message after 5 seconds
      setTimeout(() => {
        this.showSuccess = false;
      }, 5000);
    }, 1500); // Simulate network delay
  }

  cancelVote(): void {
    this.showVoteModal = false;
    this.selectedCandidateId = null;
    this.selectedCandidate = null;
    this.voterName = '';
    this.voterAge = null;
    this.voterIdNumber = '';
  }

  goBack(): void {
    this.router.navigate(['/live/election', this.electionName]);
  }
}
