import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
export interface Category {
  id?: number;
  name: string;
  description?: string;
}

export interface AudioTrack {
  id?: number;
  title: string;
  url: string;
  description?: string;
  category?: Category;
  favorite?: boolean;
  username?: string; // who uploaded
}

export interface AudioFeedback {
  id?: number;
  userName: string;
  audioId: number;
  username?: string; // who gave feedback
  rating: number;
  comment?: string;
}

export interface AudioPlay {
  userName: string;
  audioId: number;
  username?: string;
  moodAtPlay?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AudioTherapyService {
  
 private base = 'http://localhost:8080/api/audiotherapy';
  constructor(private http: HttpClient) {}

  // Tracks
  getTracks(): Observable<AudioTrack[]> { return this.http.get<AudioTrack[]>(`${this.base}/tracks`); }
  uploadTrack(track: AudioTrack): Observable<AudioTrack> { return this.http.post<AudioTrack>(`${this.base}/tracks/upload`, track); }
  deleteTrack(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/tracks/delete/${id}`); }

  // Categories
  getCategories(): Observable<Category[]> { return this.http.get<Category[]>(`${this.base}/categories`); }
  createCategory(cat: Category): Observable<Category> { return this.http.post<Category>(`${this.base}/categories/create`, cat); }

  // Feedback
  submitFeedback(fb: AudioFeedback): Observable<AudioFeedback> { return this.http.post<AudioFeedback>(`${this.base}/feedback`, fb); }
  getFeedback(audioId: number): Observable<AudioFeedback[]> { return this.http.get<AudioFeedback[]>(`${this.base}/feedback/${audioId}`); }
  getAvgRating(audioId: number): Observable<number> { return this.http.get<number>(`${this.base}/feedback/${audioId}/avg`); }
getTopTracks(): Observable<any[]> {
  return this.http.get<any[]>(`${this.base}/analytics/top-tracks`);
}


  // Play logging
  logPlay(play: AudioPlay): Observable<any> { return this.http.post(`${this.base}/log-play`, play); }
}