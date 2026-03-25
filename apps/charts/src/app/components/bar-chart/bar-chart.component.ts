import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { Chart, BarController, BarElement, LinearScale, CategoryScale, Tooltip, Legend } from 'chart.js';

Chart.register(BarController, BarElement, LinearScale, CategoryScale, Tooltip, Legend);

@Component({
  selector:   'app-bar-chart',
  standalone: true,
  template: `<canvas #canvas></canvas>`,
  styles:   ['canvas { max-height: 260px; }'],
})
export default class BarChartComponent implements OnInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  ngOnInit() {
    this.chart = new Chart(this.canvasRef.nativeElement, {
      type: 'bar',
      data: {
        labels: ['Electronics', 'Clothing', 'Books', 'Food', 'Toys', 'Sports'],
        datasets: [{
          label: 'Sales',
          data: [4200, 3100, 1800, 5600, 2200, 3800],
          backgroundColor: [
            '#0ea5e9','#8b5cf6','#10b981','#f59e0b','#ef4444','#64748b',
          ],
          borderRadius: 6,
        }],
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
          x: { grid: { display: false } },
        },
      },
    });
  }

  ngOnDestroy() { this.chart?.destroy(); }
}
