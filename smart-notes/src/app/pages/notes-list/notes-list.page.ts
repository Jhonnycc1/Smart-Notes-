import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Note } from '../../models/note';
import { NoteService } from '../../services/note.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-notes-list',
  templateUrl: './notes-list.page.html',
  styleUrls: ['./notes-list.page.scss'],
})
export class NotesListPage {

  notes: Note[] = [];

  constructor(
    private noteService: NoteService,
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  ionViewWillEnter() {
    this.loadNotes();
  }

  loadNotes() {
    this.notes = this.noteService.getAll();
  }

  newNote() {
    this.router.navigate(['/note-form']);
  }

  editNote(note: Note) {
    this.router.navigate(['/note-form', note.id]);
  }

  async confirmDelete(note: Note) {
    const alert = await this.alertCtrl.create({
      header: 'Eliminar nota',
      message: `¿Seguro que deseas eliminar la nota <b>${note.title}</b>?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.noteService.delete(note.id);
            this.loadNotes();
          }
        }
      ]
    });

    await alert.present();
  }

  getColorClass(note: Note): string {
    return `note-${note.color || 'default'}`;
  }
}
