import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { SomaComponent } from './app/soma/soma';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SomaComponent],
  template: `
    
    <app-soma></app-soma>
  `,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);
