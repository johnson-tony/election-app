import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Party {
  id: number;
  name: string;
  symbol: string;
  abbreviation: string;
}

@Component({
  standalone: true,
  selector: 'app-parties',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './parties.component.html',
})
export class PartiesComponent {
  parties: Party[] = [
    { id: 1, name: 'Dravida Munnetra Kazhagam', symbol: '🎵', abbreviation: 'DMK' },
    { id: 2, name: 'All India Anna Dravida Munnetra Kazhagam', symbol: '🌺', abbreviation: 'AIADMK' },
    { id: 3, name: 'Bharatiya Janata Party', symbol: '🔔', abbreviation: 'BJP' },
    { id: 4, name: 'Indian National Congress', symbol: '🙏', abbreviation: 'Congress' },
    { id: 5, name: 'Telugu Desam Party', symbol: '🌻', abbreviation: 'TDP' },
    { id: 6, name: 'Nationalist Congress Party', symbol: '🌙', abbreviation: 'NCP' },
    { id: 7, name: 'Samajwadi Party', symbol: '🐮', abbreviation: 'SP' },
    { id: 8, name: 'All India Trinamool Congress', symbol: '✋', abbreviation: 'TMC' },
  ];

  showModal = false;
  isEditing = false;
  currentParty: Party | null = null;
  partyForm: FormGroup;

  symbolOptions = ['🎵', '🌺', '🔔', '🙏', '🌻', '🌙', '🐮', '✋', '⭐', '🎯', '🏛️', '⚔️', '🛡️', '🔱', '🏹'];

  constructor(private fb: FormBuilder) {
    this.partyForm = this.fb.group({
      name: ['', Validators.required],
      symbol: ['', Validators.required],
      abbreviation: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(20)]],
    });
  }

  openAddModal() {
    this.isEditing = false;
    this.currentParty = null;
    this.partyForm.reset({ symbol: '🎯' });
    this.showModal = true;
  }

  openEditModal(party: Party) {
    this.isEditing = true;
    this.currentParty = party;
    this.partyForm.patchValue(party);
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.partyForm.reset();
  }

  saveParty() {
    if (this.partyForm.valid) {
      const formValue = this.partyForm.value;

      if (this.isEditing && this.currentParty) {
        // Update existing
        const index = this.parties.findIndex(p => p.id === this.currentParty!.id);
        if (index !== -1) {
          this.parties[index] = { ...this.currentParty, ...formValue };
        }
      } else {
        // Add new
        const newId = Math.max(...this.parties.map(p => p.id), 0) + 1;
        this.parties.push({ id: newId, ...formValue });
      }

      this.closeModal();
    } else {
      this.partyForm.markAllAsTouched();
    }
  }

  deleteParty(party: Party) {
    if (confirm(`Are you sure you want to delete "${party.name}"?`)) {
      this.parties = this.parties.filter(p => p.id !== party.id);
    }
  }

  trackByParty(index: number, party: Party): number {
    return party.id;
  }
}

