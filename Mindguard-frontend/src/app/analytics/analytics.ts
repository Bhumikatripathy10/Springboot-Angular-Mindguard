import { Component, OnInit } from '@angular/core';

import { Chart } from 'chart.js';
import { AudioTherapyService } from '../audio-therapy-service';

@Component({
  selector: 'app-analytics',
  imports: [],
  templateUrl: './analytics.html',
  styleUrl: './analytics.css'
})
export class Analytics implements OnInit {
topTracks: any[] = [];
  topMoods: any[] = [];
  chartTopTracks: any;
  chartTopMoods: any;

  constructor(private audiotherapyservice: AudioTherapyService) {}

  ngOnInit() {
    this.loadTopTracks();
    
  }

  loadTopTracks() {
    this.audiotherapyservice.getTopTracks().subscribe({
      next: (data: any[]) => {
        this.topTracks = data;
        const labels = data.map(d => d.title);
        const counts = data.map(d => d.plays);

        setTimeout(() => {
          if (this.chartTopTracks) this.chartTopTracks.destroy();
          this.chartTopTracks = new Chart('chartTopTracks', {
            type: 'bar',
            data: {
              labels,
              datasets: [
                {
                  data: counts,
                  label: 'Number of Plays',
                  backgroundColor: '#4caf50',
                }
              ]
            },
            options: {
              responsive: true,
              plugins: { legend: { display: false } },
              scales: {
                x: { title: { display: true, text: 'Track Title' } },
                y: { title: { display: true, text: 'Plays' } }
              }
            }
          });
        });
      },
      error: () => alert('Failed to load top tracks.')
    });
  }

 
  }

