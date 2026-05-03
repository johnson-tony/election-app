import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface AdminConstituency {
  id: number;
  name: string;
  state: string;
  district: string;
  type: 'Parliament' | 'Assembly';
  population: number;
}

@Component({
  standalone: true,
  selector: 'app-constituencies',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './constituencies.component.html',
})
export class ConstituenciesComponent {
  constituencies: AdminConstituency[] = [
    { id: 1, name: 'Chennai North', state: 'Tamil Nadu', district: 'Chennai', type: 'Parliament', population: 1500000 },
    { id: 2, name: 'Chennai South', state: 'Tamil Nadu', district: 'Chennai', type: 'Parliament', population: 1800000 },
    { id: 3, name: 'Coimbatore', state: 'Tamil Nadu', district: 'Coimbatore', type: 'Parliament', population: 1200000 },
    { id: 4, name: 'Bangalore South', state: 'Karnataka', district: 'Bengaluru', type: 'Parliament', population: 2000000 },
    { id: 5, name: 'Whitefield', state: 'Karnataka', district: 'Bengaluru', type: 'Assembly', population: 500000 },
    { id: 6, name: 'Fort', state: 'Maharashtra', district: 'Mumbai', type: 'Assembly', population: 300000 },
  ];

  showModal = false;
  isEditing = false;
  currentConstituency: AdminConstituency | null = null;
  constituencyForm: FormGroup;

  states = ['Tamil Nadu', 'Karnataka', 'Maharashtra', 'Delhi', 'West Bengal'];
  types = ['Parliament', 'Assembly'];
  districts: { [key: string]: string[] } = {
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Trichy', 'Salem'],
    'Karnataka': ['Bengaluru', 'Mysore', 'Mangalore', 'Hubli', 'Belgaum'],
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad'],
    'Delhi': ['Central Delhi', 'North West Delhi', 'East Delhi', 'West Delhi', 'New Delhi'],
    'West Bengal': ['Kolkata', 'Darjeeling', 'Jalpaiguri', 'Murshidabad', 'Birbhum']
  };

  constructor(private fb: FormBuilder) {
    this.constituencyForm = this.fb.group({
      name: ['', Validators.required],
      state: ['', Validators.required],
      district: ['', Validators.required],
      type: ['Parliament', Validators.required],
      population: [0, [Validators.required, Validators.min(1)]],
    });
  }

  openAddModal() {
    this.isEditing = false;
    this.currentConstituency = null;
    this.constituencyForm.reset({ type: 'Parliament', state: '', population: 0 });
    this.showModal = true;
  }

  openEditModal(constituency: AdminConstituency) {
    this.isEditing = true;
    this.currentConstituency = constituency;
    this.constituencyForm.patchValue(constituency);
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.constituencyForm.reset();
  }

  saveConstituency() {
    if (this.constituencyForm.valid) {
      const formValue = this.constituencyForm.value;

      if (this.isEditing && this.currentConstituency) {
        const index = this.constituencies.findIndex(c => c.id === this.currentConstituency!.id);
        if (index !== -1) {
          this.constituencies[index] = { ...this.currentConstituency, ...formValue };
        }
      } else {
        const newId = Math.max(...this.constituencies.map(c => c.id), 0) + 1;
        this.constituencies.push({ id: newId, ...formValue });
      }

      this.closeModal();
    } else {
      this.constituencyForm.markAllAsTouched();
    }
  }

  deleteConstituency(constituency: AdminConstituency) {
    if (confirm(`Are you sure you want to delete "${constituency.name}"?`)) {
      this.constituencies = this.constituencies.filter(c => c.id !== constituency.id);
    }
  }

  getTypeClass(type: string): string {
    return type === 'Parliament' ? 'bg-indigo-50 text-indigo-700' : 'bg-emerald-50 text-emerald-700';
  }

  getAvailableDistricts(): string[] {
    const state = this.constituencyForm.get('state')?.value;
    return state ? this.districts[state] || [] : [];
  }

  trackByConstituency(index: number, constituency: AdminConstituency): number {
    return constituency.id;
  }
}
