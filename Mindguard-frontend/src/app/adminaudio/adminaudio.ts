import { Component, NgModule, OnInit } from '@angular/core';
import { AudioTrack, Category } from '../audio-therapy-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../auth';
import { AudioTherapyService } from '../audio-therapy-service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-adminaudio',
  imports: [FormsModule,CommonModule],
  templateUrl: './adminaudio.html',
  styleUrl: './adminaudio.css'
})
export class Adminaudio implements OnInit {
  isAdmin = false;
  errorMessage = '';
  successMessage = '';

  tracks: AudioTrack[] = [];
  categories: Category[] = [];

  newTrack: AudioTrack = { title: '', url: '', category: undefined, description: '', username: '' };
  newCategory: Category = { name: '', description: '' };

  constructor(private audiotherapyservice: AudioTherapyService, private auth: Auth) {}

  ngOnInit(): void {
    const user = this.auth.getCurrentUser();
    if (user && this.auth.isAdmin()) {
      this.isAdmin = true;
      this.loadTracks();
      this.loadCategories();
    } else {
      this.isAdmin = false;
      this.errorMessage = 'You do not have access to this page.';
    }
  }

  loadTracks() {
    if (!this.isAdmin) return;
    this.audiotherapyservice.getTracks().subscribe(
      t => this.tracks = t,
      err => this.errorMessage = 'Failed to load tracks.'
    );
  }

  loadCategories() {
    if (!this.isAdmin) return;
    this.audiotherapyservice.getCategories().subscribe(
      c => this.categories = c,
      err => this.errorMessage = 'Failed to load categories.'
    );
  }

  uploadTrack() {
    if (!this.newTrack.title || !this.newTrack.url || !this.newTrack.category || !this.newTrack.description) {
      this.errorMessage = 'Please fill all fields before uploading audio.';
      this.successMessage = '';
      return;
    }

    const user = this.auth.getCurrentUser();
    if (user) this.newTrack.username = user.username;

    this.audiotherapyservice.uploadTrack(this.newTrack).subscribe(() => {
      this.successMessage = 'Audio uploaded successfully!';
      this.errorMessage = '';
      this.newTrack = { title: '', url: '', category: undefined, description: '', username: '' };
      this.loadTracks();
      setTimeout(() => this.successMessage = '', 3000);
    }, () => this.errorMessage = 'Failed to upload audio.');
  }

  deleteTrack(track: AudioTrack) {
    if (!track.id) return;
    this.audiotherapyservice.deleteTrack(track.id).subscribe(
      () => this.loadTracks(),
      () => this.errorMessage = 'Failed to delete track.'
    );
  }

  createCategory() {
    if (!this.newCategory.name || !this.newCategory.description) {
      this.errorMessage = 'Please fill all fields before creating category.';
      this.successMessage = '';
      return;
    }

    this.audiotherapyservice.createCategory(this.newCategory).subscribe(() => {
      this.successMessage = 'Category created successfully!';
      this.errorMessage = '';
      this.newCategory = { name: '', description: '' };
      this.loadCategories();
      setTimeout(() => this.successMessage = '', 3000);
    }, () => this.errorMessage = 'Failed to create category.');
  }
}