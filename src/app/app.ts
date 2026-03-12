import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginComponent } from './login.component';
import type { LoginModel } from './login.model';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoginComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('temp2');
  onLogin(payload: LoginModel) {
    // handle login event from child component (simple console by default)
    console.log('App received login', payload);
  }
}
