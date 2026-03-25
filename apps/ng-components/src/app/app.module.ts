import { NgModule }          from '@angular/core';
import { BrowserModule }     from '@angular/platform-browser';
import { AppComponent }      from './app.component';
import NgComponentsDemoComponent from './pages/ng-components-demo.component';

@NgModule({
  declarations: [AppComponent],
  imports:      [BrowserModule, NgComponentsDemoComponent],
  bootstrap:    [AppComponent],
})
export class AppModule {}
