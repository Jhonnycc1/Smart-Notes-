import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { NoteService } from '../../services/note.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
})
export class SettingsPage {

  darkTheme = false;

  constructor(
    private noteService: NoteService,
    private alertCtrl: AlertController
  ) {}

  toggleTheme() {
    this.darkTheme = !this.darkTheme;
    document.body.classList.toggle('dark', this.darkTheme);
  }

  async clearAllNotes() {
    const alert = await this.alertCtrl.create({
      header: 'Eliminar todo',
      message: '¿Seguro que deseas eliminar <b>todas</b> las notas?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => this.noteService.deleteAll()
        }
      ]
    });

    await alert.present();
  }
}
