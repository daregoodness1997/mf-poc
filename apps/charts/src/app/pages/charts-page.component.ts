import { Component, OnInit }   from '@angular/core';
import { CommonModule }         from '@angular/common';
import LineChartComponent       from '../components/line-chart/line-chart.component';
import BarChartComponent        from '../components/bar-chart/bar-chart.component';
import PieChartComponent        from '../components/pie-chart/pie-chart.component';

@Component({
  selector:  'app-charts-page',
  standalone: true,
  imports:   [CommonModule, LineChartComponent, BarChartComponent, PieChartComponent],
  template: `
    <div class="charts-page">
      <div class="charts-page__header">
        <h1 class="charts-page__title">Charts</h1>
        <p class="charts-page__sub">Angular micro-frontend · Chart.js</p>
      </div>

      <div class="charts-page__grid">
        <div class="charts-page__card">
          <h2>Monthly Revenue</h2>
          <app-line-chart></app-line-chart>
        </div>
        <div class="charts-page__card">
          <h2>Sales by Category</h2>
          <app-bar-chart></app-bar-chart>
        </div>
        <div class="charts-page__card charts-page__card--center">
          <h2>Traffic Sources</h2>
          <app-pie-chart></app-pie-chart>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .charts-page { padding: 1.5rem; }
    .charts-page__header { margin-bottom: 1.5rem; }
    .charts-page__title { font-size: 1.6rem; color: #1e293b; margin: 0; font-family: -apple-system, sans-serif; }
    .charts-page__sub   { color: #64748b; font-size: 0.85rem; margin: 0.25rem 0 0; font-family: -apple-system, sans-serif; }
    .charts-page__grid  {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.25rem;
    }
    .charts-page__card {
      background: #fff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 1.25rem;
    }
    .charts-page__card h2 {
      font-size: 1rem;
      color: #1e293b;
      margin: 0 0 1rem;
      font-family: -apple-system, sans-serif;
    }
    .charts-page__card--center {
      grid-column: 1 / -1;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    @media (max-width: 700px) {
      .charts-page__grid { grid-template-columns: 1fr; }
      .charts-page__card--center { grid-column: 1; }
    }
  `],
})
export default class ChartsPageComponent {}
