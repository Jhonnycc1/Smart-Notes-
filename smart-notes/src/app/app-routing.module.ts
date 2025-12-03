import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'tabs/notes',   // 👈 ruta inicial
    pathMatch: 'full',
  },
  {
    path: 'tabs',
    loadChildren: () =>
      import('./tabs/tabs.module').then((m) => m.TabsPageModule),
  },
  {
    path: 'note-form',
    loadChildren: () =>
      import('./pages/note-form/note-form.module').then(
        (m) => m.NoteFormPageModule
      ),
  },
  {
    path: 'note-form/:id',
    loadChildren: () =>
      import('./pages/note-form/note-form.module').then(
        (m) => m.NoteFormPageModule
      ),
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      preloadingStrategy: PreloadAllModules,
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}