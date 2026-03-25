import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { Chart, PieController, ArcElement, Tooltip, Legend } from 'chart.js';

Chart.register(PieController, ArcElement, Tooltip, Legend);

@Component({
  selector:   'app-pie-chart',
  standalone: true,
  template: `<canvas #canvas style="max-width:320px;"></canvas>`,
  styles:   ['canvas { max-height: 280px; }'],
})
export default class PieChartComponent implements OnInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  ngOnInit() {
    this.chart = new Chart(this.canvasRef.nativeElement, {
      type: 'pie',
      data: {
        labels: ['Organic Search', 'Direct', 'Social Media', 'Email', 'Referral'],
        datasets: [{
          data: [38, 22, 18, 12, 10],
          backgroundColor: ['#0ea5e9','#8b5cf6','#10b981','#f59e0b','#64748b'],
          hoverOffset: 6,
        }],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { padding: 16, font: { size: 12 } },
          },
        },
      },
    });
  }

  ngOnDestroy() { this.chart?.destroy(); }
}
