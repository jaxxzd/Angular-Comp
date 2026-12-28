import { Component, inject } from '@angular/core';
import { Title } from '../../components/shared/title/title';
import { TodosService } from '../../services/todos.service';
import {MatIconModule} from '@angular/material/icon'

@Component({
  imports: [Title, MatIconModule],
  selector: 'app-todos',
  styleUrl: './todos.css',
  templateUrl: './todos.html',
})
export class Todos {
  readonly todos = inject(TodosService);

  addTodo(event: Event) {
    event.preventDefault();

    const inputElement = event.target as HTMLInputElement;

    const title = inputElement.value.trim();
    if(!title) return;

    this.todos.add(title);
    inputElement.value = '';
  }
}
