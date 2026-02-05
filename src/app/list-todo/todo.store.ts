import {patchState, signalStore, withMethods, withState} from '@ngrx/signals';

export interface Todo{
  id: number;
  title: string;
  completed: boolean;
}
type TodoState = {
  todos: Todo[];
};
const initialState: TodoState = {
  todos: [
    { id: 1, title: 'A', completed: false },
  ]
};
export const TodoStore = signalStore(
  {providedIn: 'root'},
  withState(initialState),
  withMethods((store) => ({
    addTodo(title: string){
      const newTodo: Todo = {id: Date.now(), title, completed: false};
      patchState(store, {todos: [... store.todos(), newTodo]});
    },
    toggleTodo(id: number){
      const updatedTodos = store.todos().map(t =>
      t.id === id ? { ...t, completed: !t.completed} : t );
      patchState(store, {todos: updatedTodos});
    },
    removeTodo(id: number){
      patchState(store, {
        todos: store.todos().filter(t => t.id !==id)
      });
    }
  }))
);
