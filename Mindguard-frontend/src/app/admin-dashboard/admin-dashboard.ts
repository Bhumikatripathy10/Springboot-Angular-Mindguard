import { Component, OnInit } from '@angular/core';
import { Auth } from '../auth';
import { Chart,
  LineController,
  LineElement,
  PointElement,
  BarController,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend } from 'chart.js';
import { CountUpModule } from 'ngx-countup';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
Chart.register(
  LineController,
  LineElement,
  PointElement,
  BarController,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

@Component({
  selector: 'app-admin-dashboard',
  imports: [FormsModule,CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit {
  username: string = '';
  isAdmin: boolean = false;
  today: Date = new Date();

  totalUsers: number = 0;
  totalPlays: number = 0;
  totalFeedbacks: number = 0;

  audioChart: Chart | undefined;
  feedbackChart: Chart | undefined;
  userChart: Chart | undefined;
  moodChart: Chart | undefined;

  // Chart type rotation arrays
  audioChartTypes: ('line'|'bar'|'radar')[] = ['line','bar','radar'];
  feedbackChartTypes: ('doughnut'|'pie'|'polarArea')[] = ['doughnut','pie','polarArea'];
  userChartTypes: ('bar'|'line'|'radar')[] = ['bar','line','radar'];
  moodChartTypes: ('pie'|'doughnut'|'polarArea')[] = ['pie','doughnut','polarArea'];

  audioChartIndex = 0;
  feedbackChartIndex = 0;
  userChartIndex = 0;
  moodChartIndex = 0;

  constructor(private auth: Auth, private router: Router) {}

  ngOnInit(): void {
    const user = this.auth.getCurrentUser();
    this.username = user?.username || 'Guest';
    this.isAdmin = user?.role?.toUpperCase() === 'ADMIN';

    this.initCharts();
    this.updateKPI();
    this.rotateCharts();

    setInterval(() => {
      this.updateKPI();
      this.updateCharts();
    }, 5000);
  }

  /** Initialize charts */
  initCharts() {
    this.audioChart = this.createAudioChart();
    this.feedbackChart = this.createFeedbackChart();
    this.userChart = this.createUserChart();
    this.moodChart = this.createMoodChart();
  }

  /** Rotate chart types safely */
  rotateCharts() {
    setInterval(() => {
      this.audioChartIndex = (this.audioChartIndex + 1) % this.audioChartTypes.length;
      this.feedbackChartIndex = (this.feedbackChartIndex + 1) % this.feedbackChartTypes.length;
      this.userChartIndex = (this.userChartIndex + 1) % this.userChartTypes.length;
      this.moodChartIndex = (this.moodChartIndex + 1) % this.moodChartTypes.length;

      if(this.audioChart){ this.audioChart.destroy(); this.audioChart = this.createAudioChart(); }
      if(this.feedbackChart){ this.feedbackChart.destroy(); this.feedbackChart = this.createFeedbackChart(); }
      if(this.userChart){ this.userChart.destroy(); this.userChart = this.createUserChart(); }
      if(this.moodChart){ this.moodChart.destroy(); this.moodChart = this.createMoodChart(); }
    }, 8000);
  }

  /** Create charts with current type */
  createAudioChart(): Chart {
    return new Chart('audioChart', {
      type: this.audioChartTypes[this.audioChartIndex],
      data: {
        labels:['Jan','Feb','Mar','Apr','May','Jun'],
        datasets:[{ label:'Audio Plays', data:Array.from({length:6}, ()=>this.randomInt(50,150)), backgroundColor:'#2196f3', borderColor:'#2196f3', fill:true }]
      },
      options:{ responsive:true, plugins:{ legend:{ display:false } }, scales:{ y:{ beginAtZero:true } } }
    });
  }

  createFeedbackChart(): Chart {
    return new Chart('feedbackChart', {
      type: this.feedbackChartTypes[this.feedbackChartIndex],
      data: {
        labels:['Positive','Neutral','Negative'],
        datasets:[{ data:[this.randomInt(20,60), this.randomInt(10,40), this.randomInt(5,30)], backgroundColor:['#4caf50','#ff9800','#f44336'] }]
      },
      options:{ responsive:true }
    });
  }

  createUserChart(): Chart {
    return new Chart('userChart', {
      type: this.userChartTypes[this.userChartIndex],
      data: {
        labels:['Jan','Feb','Mar','Apr','May','Jun'],
        datasets:[{ label:'Users', data:Array.from({length:6}, ()=>this.randomInt(10,120)), backgroundColor:'#ff9800' }]
      },
      options:{ responsive:true, plugins:{ legend:{ display:false } } }
    });
  }

  createMoodChart(): Chart {
    return new Chart('moodChart', {
      type: this.moodChartTypes[this.moodChartIndex],
      data: {
        labels:['Happy','Sad','Anxious','Neutral'],
        datasets:[{ data:[this.randomInt(20,50), this.randomInt(5,25), this.randomInt(10,30), this.randomInt(15,35)], backgroundColor:['#4caf50','#f44336','#ff9800','#2196f3'] }]
      },
      options:{ responsive:true }
    });
  }

  /** Update KPI cards */
  updateKPI() {
    this.totalUsers = this.randomInt(100,200);
    this.totalPlays = this.randomInt(400,600);
    this.totalFeedbacks = this.randomInt(50,100);
  }

  /** Update chart data safely */
  updateCharts() {
    if(this.audioChart) {
      this.audioChart.data.datasets[0].data = Array.from({length:6}, ()=>this.randomInt(50,150));
      this.audioChart.update();
    }
    if(this.feedbackChart) {
      this.feedbackChart.data.datasets[0].data = [this.randomInt(20,60), this.randomInt(10,40), this.randomInt(5,30)];
      this.feedbackChart.update();
    }
    if(this.userChart) {
      this.userChart.data.datasets[0].data = Array.from({length:6}, ()=>this.randomInt(10,120));
      this.userChart.update();
    }
    if(this.moodChart) {
      this.moodChart.data.datasets[0].data = [this.randomInt(20,50), this.randomInt(5,25), this.randomInt(10,30), this.randomInt(15,35)];
      this.moodChart.update();
    }
  }

  randomInt(min:number,max:number): number { return Math.floor(Math.random()*(max-min+1))+min; }

  goToLogs() {
    if(this.isAdmin) this.router.navigate(['/admin-dashboard/adminaudio']);
    else alert('ADMIN CAN MANAGE LOGS');
  }
}