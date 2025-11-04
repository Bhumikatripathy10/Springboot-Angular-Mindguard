import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
export interface MoodEntry {
  date: string;
  mood: 'great' | 'good' | 'okay' | 'low' | 'difficult';
  note: string;
  activities: string[];
   username?: string; // optional for backend
}



@Injectable({
  providedIn: 'root'
})
export class Calendarservice {
  private apiUrl = 'http://localhost:8080/api/calendar';

  constructor(private http: HttpClient) { }

  saveEntry(entry: MoodEntry): Observable<any> {
    const payload = {
      ...entry,
     activities: entry.activities
 // important: stringify
    };
    return this.http.post(`${this.apiUrl}/entry`, payload);
  }

  getTodayEntry(username: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/entry/today/${username}`);
  }

  getRecentEntries(username: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/recent/${username}`);
  }
}