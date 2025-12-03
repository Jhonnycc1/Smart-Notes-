import { Component } from '@angular/core';
import { Note } from '../../models/note';
import { NoteService } from '../../services/note.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
})
export class SearchPage {

  term = '';
  color = '';
  tag = '';
  results: Note[] = [];
  tags: string[] = [];

  constructor(
    private noteService: NoteService,
    private router: Router
  ) {}

  ionViewWillEnter() {
    this.tags = this.noteService.getAllTags();
    this.search();
  }

  search() {
    this.results = this.noteService.search(this.term, this.color || undefined, this.tag || undefined);
  }

  clearFilters() {
    this.term = '';
    this.color = '';
    this.tag = '';
    this.search();
  }

  editNote(note: Note) {
    this.router.navigate(['/note-form', note.id]);
  }

  getColorClass(note: Note): string {
    return `note-${note.color || 'default'}`;
  }
}
