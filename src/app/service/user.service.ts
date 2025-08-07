import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { JwtHelperService } from "@auth0/angular-jwt";
// Créez ce modèle
import { User } from '../Entites/User.Entites';
import { LoginDto } from '../Entites/login.dto';
import { ForgotPasswordDto } from '../Entites/forgot-password.dto';
import { ResetPasswordDto } from '../Entites/reset-password.dto';
import { Fournisseur } from '../Entites/Fournisseur';
import { Famillefournisseur } from '../Entites/Famillefournisseur';
import { Article } from '../Entites/Article';
import { Famillearticle } from '../Entites/Famillearticle';
import { Mouvement } from '../Entites/Mouvement';
import { AssignRole } from '../Entites/AssignRole';
@Injectable({
  providedIn: 'root'
})
export class UserService {
  helper=new JwtHelperService();
  private apiUrl = 'https://localhost:7080/User'; // URL de votre API
  private apiUrl2 = 'https://localhost:7080/Fournisseur';
  private apiUrl3 = 'https://localhost:7080/FamilleFournisseur';
  private apiUrl4 = 'https://localhost:7080/Article';
  private apiUrl5 = 'https://localhost:7080/FamilleArticle';
   private apiUrl6 = 'https://localhost:7080/Mouvement';
   private apiUrl7 = 'https://localhost:7080/Role';
   private userId: string | null = null;
  constructor(private http: HttpClient) { }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/GetUsers`, { headers: this.getAuthHeaders() });
  }

  addUser(user: User): Observable<any> {
    return this.http.post(`${this.apiUrl}/AddUsers`, user);
  }
  updateUser(id: number,user: User): Observable<any> {
    return this.http.put(`${this.apiUrl}/UpdateUser/${id}`, user);
  }
  deleteUser(id: number): Observable<any> {
    if (!id) {
      throw new Error('User ID is required for deletion');
    }
    return this.http.delete(`${this.apiUrl}/DeleteUser/${id}`);
  }
  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/GetUser/${id}`);
  }
 loginUser(loginData: LoginDto): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/Login`, loginData).pipe(
      tap(response => {
        console.log('Réponse complète de login :', response);
        if (response && response.userId) { // Vérifier 'Id' (casse correcte)
          localStorage.setItem('userId', response.userId.toString());
          console.log('ID utilisateur stocké avec succès :', response.userId);
        } else {
          console.warn('Aucun ID trouvé dans la réponse :', response);
        }
      }),
      catchError((error: HttpErrorResponse) => {
        console.error('Erreur lors de la connexion :', error.status, error.message, error.error);
        return throwError(() => new Error('Échec de la connexion. Vérifiez vos identifiants ou le serveur.'));
      })
    );
  }
  forgotPassword(emailData: ForgotPasswordDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/ForgotPassword`, emailData)
      .pipe(catchError(this.handleError));
  }

 resetPassword(resetData: ResetPasswordDto): Observable<any> {
    console.log('Reset API call with:', JSON.stringify(resetData, null, 2));
    return this.http.post(`${this.apiUrl}/ResetPassword`, resetData, { observe: 'response' })
      .pipe(catchError(this.handleError));
  }

  assignRole(userId: number, roleId: number): Observable<any> {
    const assignRoleDto: AssignRole = { userId, roleId };
    console.log('Assigning role:', assignRoleDto);
    return this.http.post(`${this.apiUrl}/AssignRole`, assignRoleDto);
  }

  private handleError(error: HttpErrorResponse) {
    console.error('API Error (Full):', error);
    if (error.error instanceof ErrorEvent) {
      console.error('Client-side error:', error.error.message);
    } else {
      console.error(`Server-side error: ${error.status} - ${error.statusText}`);
      if (error.error && typeof error.error === 'object') {
        console.error('Error details:', error.error);
      } else {
        console.error('No error details, possible empty response or connection issue.');
      }
    }
    return throwError(() => new Error('Something went wrong; please try again later.'));
  }


  isLoggedIn(){

    let token = localStorage.getItem("myToken");

    if (token) {
      return true ;
    } else {
      return false;
    }
  }

  // Dans user.service.ts, modifiez userDetails()
userDetails() {
    let token: any = localStorage.getItem('myToken');
    if (token) {
      let decodeToken = this.helper.decodeToken(token);
      console.log('Decoded Token:', decodeToken); // Log pour débogage
      // Extraire nameidentifier comme ID
      const userId = decodeToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'];
      if (userId) {
        return { id: userId }; // Retourne un objet avec l'ID
      }
      console.warn('Aucune revendication nameidentifier trouvée dans le token:', decodeToken);
    }
    return null;
  }


  getUserProfile(userId: number): Observable<{ email: string; username: string; role: string }> {
    return this.http.get<{ email: string; username: string; role: string }>(`${this.apiUrl}/profile/${userId}`);
  }

  getAuthHeaders(): HttpHeaders {
    const userId = localStorage.getItem('userId');
    return userId ? new HttpHeaders().set('X-User-Id', userId) : new HttpHeaders();
  }

  getUserId(): string | null {
    if (!this.userId) {
      this.userId = localStorage.getItem('userId'); // Load from localStorage if not set
    }
    return this.userId;
  }
//Api2
  getFournisseurs(): Observable<Fournisseur[]> {
    return this.http.get<Fournisseur[]>(`${this.apiUrl2}/GetFournisseurs`);
  }

  addFournisseur(fournisseur: Fournisseur): Observable<any> {
    return this.http.post(`${this.apiUrl2}/AddFournisseurs`, fournisseur);
  }
  updateFournisseur(id: number,fournisseur: Fournisseur): Observable<any> {
    return this.http.put(`${this.apiUrl2}/UpdateFournisseur/${id}`, fournisseur);
  }
  deleteFournisseur(id: number): Observable<any> {
    if (!id) {
      throw new Error('Fournisseur ID is required for deletion');
    }
    return this.http.delete(`${this.apiUrl2}/DeleteFournisseur/${id}`);
  }
  getFournisseurById(id: number): Observable<Fournisseur> {
    return this.http.get<Fournisseur>(`${this.apiUrl2}/GetFournisseur/${id}`);
  }

//Api3
getFamilleFournisseurs(): Observable<Famillefournisseur[]> {
    return this.http.get<Famillefournisseur[]>(`${this.apiUrl3}/GetFamilleFournisseurs`);
  }

  addFamilleFournisseur(famillefournisseur: Famillefournisseur): Observable<any> {
    return this.http.post(`${this.apiUrl3}/AddFamilleFournisseurs`, famillefournisseur);
  }
  updateFamilleFournisseur(id: number,famillefournisseur: Famillefournisseur): Observable<any> {
    return this.http.put(`${this.apiUrl3}/UpdateFamilleFournisseur/${id}`, famillefournisseur);
  }
  deleteFamilleFournisseur(id: number): Observable<any> {
    if (!id) {
      throw new Error('Famille Fournisseur ID is required for deletion');
    }
    return this.http.delete(`${this.apiUrl3}/DeleteFamilleFournisseur/${id}`);
  }
  getFamilleFournisseurById(id: number): Observable<Famillefournisseur> {
    return this.http.get<Famillefournisseur>(`${this.apiUrl3}/GetFamilleFournisseur/${id}`);
  }

  //Api4
  getArticles(): Observable<Article[]> {
    return this.http.get<Article[]>(`${this.apiUrl4}/GetArticles`);
  }

  addArticle(article: Article): Observable<any> {
    return this.http.post(`${this.apiUrl4}/AddArticles`, article);
  }
  updateArticle(id: number,article: Article): Observable<any> {
    return this.http.put(`${this.apiUrl4}/UpdateArticle/${id}`, article);
  }
  deleteArticle(id: number): Observable<any> {
    if (!id) {
      throw new Error('Article ID is required for deletion');
    }
    return this.http.delete(`${this.apiUrl4}/DeleteArticle/${id}`);
  }
  getArticleById(id: number): Observable<Article> {
    return this.http.get<Article>(`${this.apiUrl4}/GetArticle/${id}`);
  }


  //Api5
getFamilleArticles(): Observable<Famillearticle[]> {
    return this.http.get<Famillearticle[]>(`${this.apiUrl5}/GetFamilleArticles`);
  }

  addFamilleArticle(famillearticle: Famillearticle): Observable<any> {
    return this.http.post(`${this.apiUrl5}/AddFamilleArticles`, famillearticle);
  }
  updateFamilleArticle(id: number,famillearticle: Famillearticle): Observable<any> {
    return this.http.put(`${this.apiUrl5}/UpdateFamilleArticle/${id}`, famillearticle);
  }
  deleteFamilleArticle(id: number): Observable<any> {
    if (!id) {
      throw new Error('Famille Article ID is required for deletion');
    }
    return this.http.delete(`${this.apiUrl5}/DeleteFamilleArticle/${id}`);
  }
  getFamilleArticleById(id: number): Observable<Famillearticle> {
    return this.http.get<Famillearticle>(`${this.apiUrl5}/GetFamilleArticle/${id}`);
  }


  //Api6
  getMouvements(): Observable<Mouvement[]> {
    return this.http.get<Mouvement[]>(`${this.apiUrl6}/GetMouvements`);
  }

 // addMouvement(mouvement: Mouvement): Observable<any> {
   // return this.http.post(`${this.apiUrl6}/AddMouvements`, mouvement);
  //}
  addMouvement(mouvement: Mouvement, options?: { headers?: HttpHeaders }): Observable<any> {
  return this.http.post(`${this.apiUrl6}/AddMouvements`, mouvement, options);
}
  updateMouvement(id: number,mouvement: Mouvement): Observable<any> {
    return this.http.put(`${this.apiUrl6}/UpdateMouvement/${id}`, mouvement);
  }
  deleteMouvement(id: number): Observable<any> {
    if (!id) {
      throw new Error('Mouvement ID is required for deletion');
    }
    return this.http.delete(`${this.apiUrl6}/DeleteMouvement/${id}`);
  }
  getMouvementById(id: number): Observable<Mouvement> {
    return this.http.get<Mouvement>(`${this.apiUrl6}/GetMouvement/${id}`);
  }
  exportMouvements(): Observable<Blob> {
    return this.http.get(`${this.apiUrl6}/export`, { responseType: 'blob' });
  }
  exportMouvement(id: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl6}/export/${id}`, { responseType: 'blob' });
  }


//Api7
  getRoles(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl7}/Get Roles`); // Correspond à /api/User/GetRoles
  }
}