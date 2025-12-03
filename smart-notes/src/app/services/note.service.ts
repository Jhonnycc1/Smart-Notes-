import { Injectable } from '@angular/core';
import { Note } from '../models/note';

@Injectable({
  providedIn: 'root'
})
export class NoteService {

  private STORAGE_KEY = 'smart_notes';

  constructor() { }

  private loadNotes(): Note[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) as Note[] : [];
  }

  private saveNotes(notes: Note[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(notes));
  }

  getAll(): Note[] {
    return this.loadNotes().sort((a, b) => b.updatedAt - a.updatedAt);
  }

  getById(id: string): Note | undefined {
    return this.loadNotes().find(n => n.id === id);
  }

  create(note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Note {
    const notes = this.loadNotes();
    const newNote: Note = {
      ...note,
      id: (crypto as any).randomUUID ? (crypto as any).randomUUID() : Date.now().toString(),
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    notes.push(newNote);
    this.saveNotes(notes);
    return newNote;
  }

  update(id: string, changes: Partial<Note>): Note | undefined {
    const notes = this.loadNotes();
    const index = notes.findIndex(n => n.id === id);
    if (index === -1) return undefined;

    const updated: Note = {
      ...notes[index],
      ...changes,
      updatedAt: Date.now()
    };
    notes[index] = updated;
    this.saveNotes(notes);
    return updated;
  }

  delete(id: string): void {
    const notes = this.loadNotes().filter(n => n.id !== id);
    this.saveNotes(notes);
  }

  deleteAll(): void {
    this.saveNotes([]);
  }

  search(term: string, color?: string, tag?: string): Note[] {
    const notes = this.getAll();
    const lower = term.toLowerCase();

    return notes.filter(n => {
      const matchesTerm =
        !term ||
        n.title.toLowerCase().includes(lower) ||
        n.content.toLowerCase().includes(lower);

      const matchesColor = !color || n.color === color;

      const matchesTag = !tag || n.tags.some(t => t.toLowerCase() === tag.toLowerCase());

      return matchesTerm && matchesColor && matchesTag;
    });
  }

  getAllTags(): string[] {
    const notes = this.getAll();
    const tags = new Set<string>();
    notes.forEach(n => n.tags.forEach(t => tags.add(t)));
    return Array.from(tags).sort();
  }
}
