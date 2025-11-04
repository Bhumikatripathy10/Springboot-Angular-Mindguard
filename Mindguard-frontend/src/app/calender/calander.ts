import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../auth';
import { Calendarservice, MoodEntry } from '../calendarservice';
// Backend format of mood entry
interface MoodEntryBackend {
  date: string;
  mood: 'great' | 'good' | 'okay' | 'low' | 'difficult';
  note: string;
  activities: string; // JSON string
  username: string;
}


@Component({
  selector: 'app-calander',
  imports: [FormsModule,CommonModule],
  templateUrl: './calander.html',
  styleUrl: './calander.css'
})
export class Calander implements OnInit {
  entries: Record<string, MoodEntry> = {};
  selectedDate: Date = new Date();
  todayString!: string;

  moodColors: Record<MoodEntry['mood'], string> = {
    great: 'green',
    good: 'blue',
    okay: 'yellow',
    low: 'orange',
    difficult: 'red'
  };

  moods: { value: MoodEntry['mood'], label: string }[] = [
    { value: 'great', label: 'Great' },
    { value: 'good', label: 'Good' },
    { value: 'okay', label: 'Okay' },
    { value: 'low', label: 'Low' },
    { value: 'difficult', label: 'Difficult' },
  ];

  activityOptions = ['exercise', 'social', 'reading', 'music', 'meditation', 'coffee'];

  // MoodTracker state
  mood: MoodEntry['mood'] | '' = '';
  note = '';
  activities: string[] = [];
  expandedHistory = true;

  // Logged-in username
  username: string = '';

  constructor(private calendarService: Calendarservice, private auth: Auth) {}

  ngOnInit() {
    const stored = localStorage.getItem('moodEntries');
    if (stored) this.entries = JSON.parse(stored);

    this.todayString = new Date().toISOString().split('T')[0];
    this.selectedDate = new Date();

    // Get logged-in username from Auth service
    const currentUser = this.auth.getCurrentUser();
    if (currentUser) this.username = currentUser.username;

    this.loadCurrentEntry();
    this.loadTodayEntryFromBackend();
  }

  // Fetch today's entry from backend
  loadTodayEntryFromBackend() {
    if (!this.username) return;
    this.calendarService.getTodayEntry(this.username).subscribe({
      next: (entry: MoodEntryBackend) => {
        if (entry) {
          const dateKey = entry.date;
          this.entries[dateKey] = {
            date: entry.date,
            mood: entry.mood,
            note: entry.note,
            activities: JSON.parse(entry.activities)
          };
          if (dateKey === this.todayString) this.loadCurrentEntry();
        }
      },
      error: (err) => console.error('Error fetching today entry:', err)
    });
  }

  // Save entry and send to backend
 saveEntry() {
  if (!this.mood) return;

  const dateKey = this.selectedDate.toISOString().split('T')[0];
  const newEntry: MoodEntry = { date: dateKey, mood: this.mood, note: this.note, activities: this.activities };

  // Update local storage
  this.entries = { ...this.entries, [dateKey]: newEntry };
  localStorage.setItem('moodEntries', JSON.stringify(this.entries));

  // Send to backend
  if (this.username) {
    const backendEntry: MoodEntry = {
      ...newEntry,
      username: this.username,
      activities: [...newEntry.activities] // keep as array locally
    };

    this.calendarService.saveEntry(backendEntry).subscribe({
      next: (res) => console.log('Saved entry to backend:', res),
      error: (err) => console.error('Error saving entry to backend:', err)
    });
  }
}


  // Original methods remain unchanged
  get currentEntry(): MoodEntry | undefined {
    const key = this.selectedDate.toISOString().split('T')[0];
    return this.entries[key];
  }

  loadCurrentEntry() {
    const entry = this.currentEntry;
    if (entry) {
      this.mood = entry.mood;
      this.note = entry.note;
      this.activities = [...entry.activities];
    } else {
      this.mood = '';
      this.note = '';
      this.activities = [];
    }
  }

  selectDate(date: string) {
    if (date !== this.todayString) {
      alert("You can only log mood for today!");
      this.selectedDate = new Date(this.todayString);
      return;
    }
    this.selectedDate = new Date(date);
    this.loadCurrentEntry();
  }

  selectMood(m: MoodEntry['mood']) {
    this.mood = m;
  }

  toggleActivity(activity: string) {
    this.activities.includes(activity)
      ? this.activities = this.activities.filter(a => a !== activity)
      : this.activities.push(activity);
  }

  deleteEntry(date: string) {
    const newEntries = { ...this.entries };
    delete newEntries[date];
    this.entries = newEntries;
    localStorage.setItem('moodEntries', JSON.stringify(this.entries));
    if (this.currentEntry?.date === date) this.loadCurrentEntry();
  }

  get sortedEntries() {
    return Object.values(this.entries).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  get recentEntries() {
    return this.sortedEntries.slice(0, 7);
  }

  getMoodStats() {
    const counts: Record<MoodEntry['mood'], number> = { great: 0, good: 0, okay: 0, low: 0, difficult: 0 };
    Object.values(this.entries).forEach(e => counts[e.mood]++);
    return counts;
  }
}