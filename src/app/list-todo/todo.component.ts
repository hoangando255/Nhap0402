import {Component, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TodoStore} from './todo.store';

@Component({
  selector:'app-todo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: 'todo.component.html',
})
export class TodoComponent {
  readonly store = inject(TodoStore);
  addNewTodo(event: any){
    const title = event.target.value;
    if(title){
      this.store.addTodo(title);
      event.target.value = '';
    }
  }
}
