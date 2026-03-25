import { NgModule }             from '@angular/core';
import { BrowserModule }        from '@angular/platform-browser';
import { AppComponent }         from './app.component';
import ChartsPageComponent      from './pages/charts-page.component';

@NgModule({
  declarations: [AppComponent],
  imports:      [BrowserModule, ChartsPageComponent],
  bootstrap:    [AppComponent],
})
export class AppModule {}
