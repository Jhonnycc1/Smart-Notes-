import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { NoteService } from '../../services/note.service';

@Component({
  selector: 'app-note-form',
  templateUrl: './note-form.page.html',
  styleUrls: ['./note-form.page.scss'],
})
export class NoteFormPage {

  isEdit = false;
  noteId?: string;

  title = '';
  content = '';
  color = 'yellow';
  tagsText = '';
  imageData?: string;
  imagePreview?: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private noteService: NoteService,
    private alertCtrl: AlertController
  ) {}

  ionViewWillEnter() {
    this.noteId = this.route.snapshot.paramMap.get('id') || undefined;
    if (this.noteId) {
      const note = this.noteService.getById(this.noteId);
      if (note) {
        this.isEdit = true;
        this.title = note.title;
        this.content = note.content;
        this.color = note.color;
        this.tagsText = note.tags.join(', ');
        this.imageData = note.imageData;
        this.imagePreview = note.imageData;
      }
    }
  }

  onImageSelected(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.imageData = reader.result as string;
      this.imagePreview = this.imageData;
    };
    reader.readAsDataURL(file);
  }

  async save() {
    if (!this.title.trim() || !this.content.trim()) {
      const alert = await this.alertCtrl.create({
        header: 'Campos obligatorios',
        message: 'El título y el contenido son obligatorios.',
        buttons: ['Aceptar']
      });
      await alert.present();
      return;
    }

    const tags = this.tagsText
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const baseNote: any = {
      title: this.title.trim(),
      content: this.content.trim(),
      color: this.color,
      tags,
      imageData: this.imageData
    };

    if (this.isEdit && this.noteId) {
      this.noteService.update(this.noteId, baseNote);
    } else {
      this.noteService.create(baseNote);
    }

    this.router.navigate(['/tabs/notes']);
  }
}
