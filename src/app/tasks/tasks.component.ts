import { Component, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TasksService } from '../services/tasks.service';
import { Task } from '../models/task';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent {
  private fb = inject(FormBuilder);
  private service = inject(TasksService);

  readonly error = signal<string | null>(null);
  readonly showModal = signal(false);
  readonly modalMode = signal<'create' | 'edit'>('create');
  readonly modalEditingId = signal<string | null>(null);

  readonly createForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: [''],
  });

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: [''],
  });

  readonly tasks$: Observable<Task[]> = this.service.tasks$();

  constructor() {
    this.service.getAll().subscribe({
      error: (err) => this.error.set(this.messageFromError(err)),
    });
  }

  openCreate() {
    this.modalMode.set('create');
    this.modalEditingId.set(null);
    this.form.reset({ title: '', description: '' });
    this.showModal.set(true);
  }

  openEdit(task: Task) {
    this.modalMode.set('edit');
    this.modalEditingId.set(task.id);
    this.form.reset({
      title: task.title,
      description: task.description ?? '',
    });
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
    this.modalEditingId.set(null);
    this.form.reset({ title: '', description: '' });
  }

  saveModal() {
    if (this.form.invalid) return;
    const { title, description } = this.form.getRawValue();
    if (this.modalMode() === 'create') {
      this.service.create({ title, description }).subscribe({
        next: () => {
          this.error.set(null);
          this.closeModal();
        },
        error: (err) => this.error.set(this.messageFromError(err)),
      });
    } else {
      const id = this.modalEditingId();
      if (!id) return;
      this.service.update(id, { title, description }).subscribe({
        next: () => {
          this.error.set(null);
          this.closeModal();
        },
        error: (err) => this.error.set(this.messageFromError(err)),
      });
    }
  }

  toggle(id: string) {
    this.service.toggleCompleted(id).subscribe({
      error: (err) => this.error.set(this.messageFromError(err)),
    });
  }

  remove(id: string) {
    this.service.delete(id).subscribe({
      error: (err) => this.error.set(this.messageFromError(err)),
    });
  }

  trackById(_: number, t: Task) {
    return t.id;
  }

  private messageFromError(err: unknown): string {
    if (typeof err === 'string') return err;
    if (err instanceof Error) return err.message;
    return 'Ha ocurrido un error inesperado.';
  }
}
