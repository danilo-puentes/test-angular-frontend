import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <header style="padding: 1rem; border-bottom: 1px solid #eee;">
      <h1 style="margin: 0; font-size: 1.5rem;">{{ title }}</h1>
    </header>
    <main style="padding: 1rem;">
      <router-outlet />
    </main>
  `,
  styleUrl: './app.css'
})
export class App {
  protected title = 'TaskBoard';
}
