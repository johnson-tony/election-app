import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

interface Candidate {
  id: number;
  name: string;
  partyName: string;
  symbol: string;
}

interface Vote {
  voterId: string;
  voterName: string;
  age: number;
  candidateId: number;
  candidateName: string;
  timestamp: Date;
}

@Component({
  standalone: true,
  selector: 'app-voting',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './voting.component.html',
})
export class VotingComponent {
  voterForm: FormGroup;
  selectedCandidateId: number | null = null;
  showSuccess = false;
  successMessage = '';
  votingStarted = false;

  constituencyName = 'Chennai North';
  electionName = 'Tamil Nadu Assembly Election 2024';

  candidates: Candidate[] = [
    { id: 1, name: 'Rajesh Kumar', partyName: 'DMK', symbol: '🎵' },
    { id: 2, name: 'Priya Sharma', partyName: 'AIADMK', symbol: '🌺' },
    { id: 3, name: 'Amit Patel', partyName: 'BJP', symbol: '🔔' },
    { id: 4, name: 'Deepa Singh', partyName: 'Congress', symbol: '🙏' },
  ];

  votes: Vote[] = [];

  constructor(private fb: FormBuilder, private route: ActivatedRoute) {
    this.voterForm = this.fb.group({
      voterName: ['', [Validators.required, Validators.minLength(3)]],
      age: ['', [Validators.required, Validators.min(18), Validators.max(120)]],
      voterId: ['', []],
    });

    // Get constituency and election from route params if available
    this.route.params.subscribe(params => {
      if (params['constituencyName']) {
        this.constituencyName = params['constituencyName'];
      }
      if (params['electionId']) {
        this.electionName = params['electionId'];
      }
    });
  }

  selectCandidate(candidateId: number) {
    this.selectedCandidateId = candidateId;
  }

  startVoting() {
    this.votingStarted = true;
  }

  backToVoterForm() {
    this.votingStarted = false;
    this.selectedCandidateId = null;
  }

  submitVote() {
    if (!this.voterForm.valid) {
      this.voterForm.markAllAsTouched();
      return;
    }

    if (this.selectedCandidateId === null) {
      alert('Please select a candidate');
      return;
    }

    const formValue = this.voterForm.value;
    const selectedCandidate = this.candidates.find(c => c.id === this.selectedCandidateId);

    if (selectedCandidate) {
      const vote: Vote = {
        voterId: formValue.voterId || `voter-${Date.now()}`,
        voterName: formValue.voterName,
        age: formValue.age,
        candidateId: this.selectedCandidateId,
        candidateName: selectedCandidate.name,
        timestamp: new Date(),
      };

      this.votes.push(vote);
      this.successMessage = `Vote recorded for ${selectedCandidate.name}. Thank you for voting!`;
      this.showSuccess = true;

      // Reset form after 3 seconds
      setTimeout(() => {
        this.resetVoting();
      }, 3000);
    }
  }

  resetVoting() {
    this.voterForm.reset();
    this.selectedCandidateId = null;
    this.showSuccess = false;
    this.votingStarted = false;
  }

  getAgeError(): string {
    const ageControl = this.voterForm.get('age');
    if (ageControl?.hasError('required')) {
      return 'Age is required';
    }
    if (ageControl?.hasError('min')) {
      return 'You must be at least 18 years old to vote';
    }
    if (ageControl?.hasError('max')) {
      return 'Please enter a valid age';
    }
    return '';
  }

  getNameError(): string {
    const nameControl = this.voterForm.get('voterName');
    if (nameControl?.hasError('required')) {
      return 'Voter name is required';
    }
    if (nameControl?.hasError('minlength')) {
      return 'Name must be at least 3 characters';
    }
    return '';
  }
}
