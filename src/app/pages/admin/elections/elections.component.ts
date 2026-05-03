import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface AdminElection {
  id: number;
  name: string;
  state: string;
  year: number;
  type: 'MP' | 'MLA';
  status: 'Scheduled' | 'Live' | 'Past';
  start_date: string;
  end_date: string;
  description: string;
}

@Component({
  standalone: true,
  selector: 'app-elections',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './elections.component.html',
})
export class ElectionsComponent {
  elections: AdminElection[] = [
    { 
      id: 1, name: 'Tamil Nadu Assembly Election 2024', state: 'Tamil Nadu', year: 2024, type: 'MLA', status: 'Live',
      start_date: '2024-04-19', end_date: '2024-06-01', description: 'State assembly election for Tamil Nadu'
    },
    { 
      id: 2, name: 'Karnataka Assembly Election 2024', state: 'Karnataka', year: 2024, type: 'MLA', status: 'Live',
      start_date: '2024-05-10', end_date: '2024-05-13', description: 'State assembly election for Karnataka'
    },
    { 
      id: 3, name: 'Lok Sabha Election 2024', state: 'India', year: 2024, type: 'MP', status: 'Live',
      start_date: '2024-04-19', end_date: '2024-06-01', description: 'General election for India'
    },
    { 
      id: 4, name: 'Tamil Nadu Assembly Election 2021', state: 'Tamil Nadu', year: 2021, type: 'MLA', status: 'Past',
      start_date: '2021-04-06', end_date: '2021-05-02', description: 'State assembly election for Tamil Nadu 2021'
    },
  ];

  showModal = false;
  isEditing = false;
  currentElection: AdminElection | null = null;
  electionForm: FormGroup;

  states = ['Tamil Nadu', 'Karnataka', 'Maharashtra', 'Delhi', 'West Bengal', 'India'];
  types = ['MP', 'MLA'];
  statuses = ['Scheduled', 'Live', 'Past'];

  constructor(private fb: FormBuilder) {
    this.electionForm = this.fb.group({
      name: ['', Validators.required],
      state: ['', Validators.required],
      year: [new Date().getFullYear(), [Validators.required, Validators.min(1900), Validators.max(2050)]],
      type: ['MLA', Validators.required],
      status: ['Scheduled', Validators.required],
      start_date: ['', Validators.required],
      end_date: ['', Validators.required],
      description: [''],
    });
  }

  openAddModal() {
    this.isEditing = false;
    this.currentElection = null;
    this.electionForm.reset({ type: 'MLA', status: 'Scheduled', year: new Date().getFullYear() });
    this.showModal = true;
  }

  openEditModal(election: AdminElection) {
    this.isEditing = true;
    this.currentElection = election;
    this.electionForm.patchValue(election);
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.electionForm.reset();
  }

  saveElection() {
    if (this.electionForm.valid) {
      const formValue = this.electionForm.value;

      if (this.isEditing && this.currentElection) {
        const index = this.elections.findIndex(e => e.id === this.currentElection!.id);
        if (index !== -1) {
          this.elections[index] = { ...this.currentElection, ...formValue };
        }
      } else {
        const newId = Math.max(...this.elections.map(e => e.id), 0) + 1;
        this.elections.push({ id: newId, ...formValue });
      }

      this.closeModal();
    } else {
      this.electionForm.markAllAsTouched();
    }
  }

  deleteElection(election: AdminElection) {
    if (confirm(`Are you sure you want to delete "${election.name}"?`)) {
      this.elections = this.elections.filter(e => e.id !== election.id);
    }
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'Live': return 'bg-rose-100 text-rose-800 border border-rose-200';
      case 'Scheduled': return 'bg-blue-100 text-blue-800 border border-blue-200';
      case 'Past': return 'bg-slate-100 text-slate-800 border border-slate-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getTypeClass(type: string): string {
    return type === 'MP' ? 'bg-indigo-50 text-indigo-700' : 'bg-emerald-50 text-emerald-700';
  }

  trackByElection(index: number, election: AdminElection): number {
    return election.id;
  }
}
