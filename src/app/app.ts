import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {SignalComponent} from './signal/signal';
import {TodoComponent} from './list-todo/todo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoComponent, SignalComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Nhap0402');
}
