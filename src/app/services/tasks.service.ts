import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, map, of, throwError, tap } from 'rxjs';
import { Task } from '../models/task';
import { API_BASE_URL } from '../core/tokens';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private http = inject(HttpClient);
  private apiBaseUrl = inject(API_BASE_URL, { optional: true }) ?? '';
  private readonly baseUrl = this.apiBaseUrl ? `${this.apiBaseUrl}/tasks` : '/api/tasks';

  private store$ = new BehaviorSubject<Task[]>([]);

  getAll(): Observable<Task[]> {
    return this.http.get<any[]>(this.baseUrl).pipe(
      map((items) => items.map(this.mapFromApi)),
      tap((items) => this.store$.next(items)),
      catchError((err) => throwError(() => err))
    );
  }

  create(payload: Pick<Task, 'title' | 'description'>): Observable<Task> {
    return this.http.post<any>(this.baseUrl, this.mapToApi({ ...payload, completed: false })).pipe(
      map(this.mapFromApi),
      tap((item) => this.store$.next([item, ...this.store$.value])),
      catchError((err) => throwError(() => err))
    );
  }

  update(id: string, changes: Partial<Pick<Task, 'title' | 'description'>>): Observable<Task> {
    const current = this.store$.value.find((t) => t.id === id);
    if (!current) {
      return throwError(() => new Error('Tarea no encontrada'));
    }
    const updated: Task = {
      ...current,
      ...changes,
      updatedAt: new Date().toISOString(),
    };

    return this.http.put<any>(`${this.baseUrl}/${id}`, this.mapToApi(updated)).pipe(
      map(this.mapFromApi),
      tap((item) => {
        const next = this.store$.value.map((t) => (t.id === id ? item : t));
        this.store$.next(next);
      }),
      catchError((err) => throwError(() => err))
    );
  }

  toggleCompleted(id: string): Observable<Task> {
    const current = this.store$.value.find((t) => t.id === id);
    if (!current) {
      return throwError(() => new Error('Tarea no encontrada'));
    }
    const updated: Task = {
      ...current,
      completed: !current.completed,
      updatedAt: new Date().toISOString(),
    };
    return this.http.put<any>(`${this.baseUrl}/${id}`, this.mapToApi(updated)).pipe(
      map(this.mapFromApi),
      tap((item) => {
        const next = this.store$.value.map((t) => (t.id === id ? item : t));
        this.store$.next(next);
      }),
      catchError((err) => throwError(() => err))
    );
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      tap(() => {
        const next = this.store$.value.filter((t) => t.id !== id);
        this.store$.next(next);
      }),
      catchError((err) => throwError(() => err))
    );
  }

  tasks$(): Observable<Task[]> {
    return this.store$.asObservable();
  }

  private mapFromApi = (it: any): Task => ({
    id: it.id,
    title: it.title,
    description: it.description,
    completed: !!it.completed,
    createdAt: it.created_at ?? it.createdAt ?? new Date().toISOString(),
    updatedAt: it.updated_at ?? it.updatedAt ?? new Date().toISOString(),
  });

  private mapToApi = (it: Partial<Task>) => ({
    id: it.id,
    title: it.title,
    description: it.description,
    completed: it.completed,
    created_at: it.createdAt,
    updated_at: it.updatedAt,
  });
}
