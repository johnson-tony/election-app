import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ElectionResult } from '../../user/past-results/past-results.component';

@Component({
  selector: 'app-past-results-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './past-results-admin.component.html',
  styleUrls: ['./past-results-admin.component.css']
})
export class PastResultsAdminComponent implements OnInit {
  results: ElectionResult[] = [
    {
      id: 1,
      year: 2019,
      state: 'Tamil Nadu',
      constituency_name: 'Chennai South',
      constituency_type: 'Parliament',
      district_name: 'Chennai',
      candidate_name: 'Thamizhachi Thangapandian',
      party_name: 'DMK',
      party_id: 101,
      gender: 'Female',
      age: 58,
      votes: 564872,
      total_valid_votes: 1120000,
      total_electors: 1500000,
      vote_share_percentage: 50.43,
      margin: 262223,
      position: 1,
      turnout_percentage: 74.67,
      status: 'Completed',
      created_at: '2024-01-01'
    }
  ];

  isModalOpen = false;
  editingResult: Partial<ElectionResult> | null = null;
  
  // Form fields
  form: Partial<ElectionResult> = this.getEmptyForm();

  ngOnInit(): void {
    // In a real app, fetch from API
  }

  getEmptyForm(): Partial<ElectionResult> {
    return {
      year: new Date().getFullYear(),
      state: '',
      constituency_name: '',
      constituency_type: 'Assembly',
      district_name: '',
      candidate_name: '',
      party_name: '',
      party_id: 0,
      gender: 'Male',
      age: 25,
      votes: 0,
      total_valid_votes: 0,
      total_electors: 0,
      vote_share_percentage: 0,
      margin: 0,
      position: 1,
      turnout_percentage: 0,
      status: 'Completed'
    };
  }

  openAddModal(): void {
    this.editingResult = null;
    this.form = this.getEmptyForm();
    this.isModalOpen = true;
  }

  editResult(res: ElectionResult): void {
    this.editingResult = res;
    this.form = { ...res };
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  saveResult(): void {
    if (this.editingResult) {
      // Update
      const index = this.results.findIndex(r => r.id === this.editingResult?.id);
      if (index > -1) {
        this.results[index] = { ...this.editingResult, ...this.form } as ElectionResult;
      }
    } else {
      // Create
      const newId = Math.max(...this.results.map(r => r.id ?? 0), 0) + 1;
      this.results.push({
        ...this.form,
        id: newId,
        created_at: new Date().toISOString()
      } as ElectionResult);
    }
    this.closeModal();
  }

  deleteResult(id: number | undefined): void {
    if (id == null) {
      return;
    }
    if (confirm('Are you sure you want to delete this result?')) {
      this.results = this.results.filter(r => r.id !== id);
    }
  }

  calculateAutoFields(): void {
    if (this.form.votes && this.form.total_valid_votes) {
      this.form.vote_share_percentage = Number(((this.form.votes / this.form.total_valid_votes) * 100).toFixed(2));
    }
    if (this.form.total_valid_votes && this.form.total_electors) {
      this.form.turnout_percentage = Number(((this.form.total_valid_votes / this.form.total_electors) * 100).toFixed(2));
    }
  }
}
