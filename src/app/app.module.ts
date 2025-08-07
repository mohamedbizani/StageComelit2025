import { NgModule } from '@angular/core';
import { bootstrapApplication, BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { RegisterAdminComponent } from './register-admin/register-admin.component';
import { LoginAdminComponent } from './login-admin/login-admin.component';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { ListUsersComponent } from './list-users/list-users.component';
import { AddUserComponent } from './add-user/add-user.component';
import { UpdateUserComponent } from './update-user/update-user.component';
import { ListFournisseursComponent } from './list-fournisseurs/list-fournisseurs.component';
import { AddFournisseurComponent } from './add-fournisseur/add-fournisseur.component';
import { UpdateFournisseurComponent } from './update-fournisseur/update-fournisseur.component';
import { ListFamillefournisseurComponent } from './list-famillefournisseur/list-famillefournisseur.component';
import { AddFamillefournisseurComponent } from './add-famillefournisseur/add-famillefournisseur.component';
import { UpdateFamillefournisseurComponent } from './update-famillefournisseur/update-famillefournisseur.component';
import { ListArticlesComponent } from './list-articles/list-articles.component';
import { AddArticleComponent } from './add-article/add-article.component';
import { UpdateArticleComponent } from './update-article/update-article.component';
import { ListFamillearticleComponent } from './list-famillearticle/list-famillearticle.component';
import { AddFamillearticleComponent } from './add-famillearticle/add-famillearticle.component';
import { UpdateFamillearticleComponent } from './update-famillearticle/update-famillearticle.component';
import { ListMouvementsComponent } from './list-mouvements/list-mouvements.component';
import { AddMouvementComponent } from './add-mouvement/add-mouvement.component';
import { UpdateMouvementComponent } from './update-mouvement/update-mouvement.component';
import { ReceptionExpeditionComponent } from './reception-expedition/reception-expedition.component';
import { BacPaletteComponent } from './bac-palette/bac-palette.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { FullCalendarModule } from '@fullcalendar/angular';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MouvementDetailComponent } from './mouvement-detail/mouvement-detail.component';
import { MatDialogModule } from '@angular/material/dialog';
import * as bootstrap from 'bootstrap';
import { ProfileComponent } from './profile/profile.component';
import { LogsComponent } from './logs/logs.component';

@NgModule({
  declarations: [
    AppComponent,
    RegisterAdminComponent,
    LoginAdminComponent,
    ForgetPasswordComponent,
    NotFoundComponent,
    ResetPasswordComponent,
    HeaderComponent,
    FooterComponent,
    SidebarComponent,
    ListUsersComponent,
    AddUserComponent,
    UpdateUserComponent,
    ListFournisseursComponent,
    AddFournisseurComponent,
    UpdateFournisseurComponent,
    ListFamillefournisseurComponent,
    AddFamillefournisseurComponent,
    UpdateFamillefournisseurComponent,
    ListArticlesComponent,
    AddArticleComponent,
    UpdateArticleComponent,
    ListFamillearticleComponent,
    AddFamillearticleComponent,
    UpdateFamillearticleComponent,
    ListMouvementsComponent,
    AddMouvementComponent,
    UpdateMouvementComponent,
    ReceptionExpeditionComponent,
    BacPaletteComponent,
    DashboardComponent,
    MouvementDetailComponent,
    ProfileComponent,
    LogsComponent
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    FullCalendarModule,
    BrowserAnimationsModule,
    MatDialogModule
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
