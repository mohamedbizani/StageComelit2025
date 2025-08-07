import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterAdminComponent } from './register-admin/register-admin.component';
import { LoginAdminComponent } from './login-admin/login-admin.component';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { ListUsersComponent } from './list-users/list-users.component';
import { AddUserComponent } from './add-user/add-user.component';
import { UpdateUserComponent } from './update-user/update-user.component';
import { ListFournisseursComponent } from './list-fournisseurs/list-fournisseurs.component';
import { AddFournisseurComponent } from './add-fournisseur/add-fournisseur.component';
import { UpdateFournisseurComponent } from './update-fournisseur/update-fournisseur.component';
import { ListFamillefournisseurComponent } from './list-famillefournisseur/list-famillefournisseur.component';
import { AddFamillefournisseurComponent } from './add-famillefournisseur/add-famillefournisseur.component';
import { UpdateFamillefournisseurComponent } from './update-famillefournisseur/update-famillefournisseur.component';
import { UpdateArticleComponent } from './update-article/update-article.component';
import { ListArticlesComponent } from './list-articles/list-articles.component';
import { AddArticleComponent } from './add-article/add-article.component';
import { UpdateFamillearticleComponent } from './update-famillearticle/update-famillearticle.component';
import { ListFamillearticleComponent } from './list-famillearticle/list-famillearticle.component';
import { AddFamillearticleComponent } from './add-famillearticle/add-famillearticle.component';
import { ListMouvementsComponent } from './list-mouvements/list-mouvements.component';
import { AddMouvementComponent } from './add-mouvement/add-mouvement.component';
import { UpdateMouvementComponent } from './update-mouvement/update-mouvement.component';
import { ReceptionExpeditionComponent } from './reception-expedition/reception-expedition.component';
import { BacPaletteComponent } from './bac-palette/bac-palette.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProfileComponent } from './profile/profile.component';
import { LogsComponent } from './logs/logs.component';


const routes: Routes = [
{path:'',component:RegisterAdminComponent},
{path:'login',component:LoginAdminComponent},
{path:'forgetpassword',component:ForgetPasswordComponent},
{path:'reset',component:ResetPasswordComponent},
{path:'listusers',component:ListUsersComponent},
{path:'adduser',component:AddUserComponent},
{path:'updateuser/:id',component:UpdateUserComponent},
{path:'listfournisseurs',component:ListFournisseursComponent},
{path:'addfournisseur',component:AddFournisseurComponent},
{path:'updatefournisseur/:id',component:UpdateFournisseurComponent},
{path:'listfamillefournisseurs',component:ListFamillefournisseurComponent},
{path:'updatefamillefournisseur/:id',component:UpdateFamillefournisseurComponent},
{path:'addfamillefournisseur',component:AddFamillefournisseurComponent},
{path:'updatearticle/:id',component:UpdateArticleComponent},
{path:'listarticles',component:ListArticlesComponent},
{path:'addarticle',component:AddArticleComponent},

{path:'updatefamillearticle/:id',component:UpdateFamillearticleComponent},
{path:'listfamillearticles',component:ListFamillearticleComponent},
{path:'addfamillearticle',component:AddFamillearticleComponent},

{path:'updatemouvement/:id',component:UpdateMouvementComponent},
{path:'listmouvements',component:ListMouvementsComponent},
{path:'addmouvement',component:AddMouvementComponent},
{path:'receptionetexpedition',component:ReceptionExpeditionComponent},
{path:'bacpalette',component:BacPaletteComponent},
{path:'dashboard',component:DashboardComponent},
{path:'profile',component:ProfileComponent},
{path:'logs',component:LogsComponent},
{path:'**',component:NotFoundComponent}



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
