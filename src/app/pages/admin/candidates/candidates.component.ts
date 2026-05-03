import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface AdminCandidate {
  id: number;
  name: string;
  party_id: number;
  election_id: number;
  constituency_id: number;
  image_url: string;
  age: number;
  education: string;
  background: string;
  status: 'Active' | 'Inactive' | 'Disqualified';
}

@Component({
  standalone: true,
  selector: 'app-candidates',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './candidates.component.html',
})
export class CandidatesComponent {
  candidates: AdminCandidate[] = [
    { 
      id: 1, name: 'Rajesh Kumar', party_id: 1, constituency_id: 1, election_id: 1, 
      image_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh', age: 45, 
      education: 'B.Sc. Mathematics', background: 'Social Worker', status: 'Active'
    },
    { 
      id: 2, name: 'Priya Sharma', party_id: 2, constituency_id: 2, election_id: 1, 
      image_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya', age: 38, 
      education: 'MBA', background: 'Businesswoman', status: 'Active'
    },
    { 
      id: 3, name: 'Amit Patel', party_id: 3, constituency_id: 4, election_id: 2, 
      image_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit', age: 52, 
      education: 'LLB', background: 'Lawyer', status: 'Active'
    },
    { 
      id: 4, name: 'Deepa Singh', party_id: 4, constituency_id: 3, election_id: 1, 
      image_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Deepa', age: 41, 
      education: 'M.A. Political Science', background: 'Activist', status: 'Active'
    },
    { 
      id: 5, name: 'Vikram Reddy', party_id: 5, constituency_id: 5, election_id: 2, 
      image_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram', age: 60, 
      education: 'Ph.D. Economics', background: 'Professor', status: 'Inactive'
    },
  ];

  showModal = false;
  isEditing = false;
  currentCandidate: AdminCandidate | null = null;
  candidateForm: FormGroup;

  parties = [
    { id: 1, name: 'DMK' }, { id: 2, name: 'AIADMK' }, { id: 3, name: 'BJP' }, 
    { id: 4, name: 'Congress' }, { id: 5, name: 'TDP' }
  ];
  constituencies = [
    { id: 1, name: 'Chennai North' }, { id: 2, name: 'Chennai South' }, 
    { id: 3, name: 'Coimbatore' }, { id: 4, name: 'Bangalore South' }, { id: 5, name: 'Whitefield' }
  ];
  elections = [
    { id: 1, title: 'Tamil Nadu Assembly Election 2024' },
    { id: 2, title: 'Karnataka Assembly Election 2024' },
    { id: 3, title: 'Lok Sabha Election 2024' },
  ];

  statuses = ['Active', 'Inactive', 'Disqualified'];

  constructor(private fb: FormBuilder) {
    this.candidateForm = this.fb.group({
      name: ['', Validators.required],
      party_id: ['', Validators.required],
      constituency_id: ['', Validators.required],
      election_id: ['', Validators.required],
      image_url: ['https://api.dicebear.com/7.x/avataaars/svg?seed=Candidate', Validators.required],
      age: ['', [Validators.required, Validators.min(25), Validators.max(100)]],
      education: ['', Validators.required],
      background: ['', Validators.required],
      status: ['Active', Validators.required],
    });
  }

  openAddModal() {
    this.isEditing = false;
    this.currentCandidate = null;
    this.candidateForm.reset({ 
      image_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=Candidate${Math.floor(Math.random() * 1000)}`,
      status: 'Active'
    });
    this.showModal = true;
  }

  openEditModal(candidate: AdminCandidate) {
    this.isEditing = true;
    this.currentCandidate = candidate;
    this.candidateForm.patchValue(candidate);
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.candidateForm.reset();
  }

  saveCandidate() {
    if (this.candidateForm.valid) {
      const formValue = {
        ...this.candidateForm.value,
        party_id: Number(this.candidateForm.value.party_id),
        constituency_id: Number(this.candidateForm.value.constituency_id),
        election_id: Number(this.candidateForm.value.election_id),
      };

      if (this.isEditing && this.currentCandidate) {
        const index = this.candidates.findIndex(c => c.id === this.currentCandidate!.id);
        if (index !== -1) {
          this.candidates[index] = { ...this.currentCandidate, ...formValue };
        }
      } else {
        const newId = Math.max(...this.candidates.map(c => c.id), 0) + 1;
        this.candidates.push({ id: newId, ...formValue });
      }

      this.closeModal();
    } else {
      this.candidateForm.markAllAsTouched();
    }
  }

  deleteCandidate(candidate: AdminCandidate) {
    if (confirm(`Are you sure you want to delete "${candidate.name}"?`)) {
      this.candidates = this.candidates.filter(c => c.id !== candidate.id);
    }
  }

  getPartyName(id: number): string {
    return this.parties.find(p => p.id === id)?.name || 'Unknown';
  }

  getConstituencyName(id: number): string {
    return this.constituencies.find(c => c.id === id)?.name || 'Unknown';
  }

  getElectionTitle(id: number): string {
    return this.elections.find(e => e.id === id)?.title || 'Unknown';
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'Active': return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
      case 'Inactive': return 'bg-slate-100 text-slate-800 border border-slate-200';
      case 'Disqualified': return 'bg-red-100 text-red-800 border border-red-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  trackByCandidate(index: number, candidate: AdminCandidate): number {
    return candidate.id;
  }
}
