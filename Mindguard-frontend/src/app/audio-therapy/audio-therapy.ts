import { Component, OnInit } from '@angular/core';
import { AudioTherapyService, AudioTrack } from '../audio-therapy-service';
import { AudioFeedback, AudioPlay } from '../audio-therapy-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../auth';
@Component({
  selector: 'app-audio-therapy',
  imports: [FormsModule,CommonModule],
  templateUrl: './audio-therapy.html',
  styleUrl: './audio-therapy.css'
})
export class AudioTherapy implements OnInit {
 tracks: AudioTrack[] = [];
  selectedTrack: AudioTrack | null = null;
  comment = '';
  selectedRating = 0;
  avgRating = 0;
  username = ''; // Replace with actual logged-in user
  isLoggedIn = false;

  constructor(private audiotherapyService: AudioTherapyService, private auth: Auth) {}

  ngOnInit() {
      this.loadTracks();

  // Fetch logged-in user once
  const user = this.auth.getCurrentUser();
  this.isLoggedIn = !!user;
  this.username = user?.username || '';
  
  }

  loadTracks() {
    this.audiotherapyService.getTracks().subscribe({
      next: (t) => this.tracks = t,
      error: () => alert('Failed to load tracks.')
    });
  }

  playTrack(track: AudioTrack) {
    this.selectedTrack = track;
    this.audiotherapyService.logPlay({ audioId: track.id!, userName: this.username }).subscribe();
    this.loadAvg(track);
  }

  rate(track: AudioTrack, rating: number) {
    this.selectedRating = rating;
  }

  submitFeedback(track: AudioTrack) {
    if (!track.id) return;
    this.audiotherapyService.submitFeedback({
      audioId: track.id,
      userName: this.username,
      rating: this.selectedRating,
      comment: this.comment
    }).subscribe(() => {
      this.comment = '';
      this.selectedRating = 0;
      this.loadAvg(track);
    });
  }

  loadAvg(track: AudioTrack) {
    this.audiotherapyService.getAvgRating(track.id!).subscribe(avg => this.avgRating = avg);
  }

  toggleFavorite(track: AudioTrack) {
    track.favorite = !track.favorite;
    // Optionally save favorite in backend if implemented
  }
}
