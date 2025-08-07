import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../service/user.service';
import { TranslateService } from '../service/translate.service';
@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  username: string | null = null;
  email: string | null = null;
  role: string | null = null;
  token: string | null = null;
  userId: string | null = null;
  profileImageUrl: string | null = null; // Changé en string | null seulement

  constructor(private router: Router, private userService: UserService,public translateService: TranslateService,private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.username = localStorage.getItem('username');
    this.email = localStorage.getItem('email');
    this.role = localStorage.getItem('role');
    this.token = localStorage.getItem('myToken');
    this.userId = localStorage.getItem('userId');
    this.profileImageUrl = localStorage.getItem('profileImageUrl'); // Charger l'image existante

    console.log('Profile data - username:', this.username, 'email:', this.email, 'role:', this.role, 'userId:', this.userId);

    if (!this.username || !this.role || !this.userId) {
      console.log('No user data found, redirecting to login');
      this.router.navigate(['/login']);
    } else {
      if (!this.email || this.email === 'Not available') {
        const id = parseInt(this.userId || '0', 10);
        if (id) {
          this.userService.getUserProfile(id).subscribe(
            res => {
              this.email = res.email || 'Not available';
              localStorage.setItem('email', this.email);
              console.log('Fetched email:', this.email);
            },
            err => {
              console.error('Error fetching profile:', err);
              this.email = 'Not available';
            }
          );
        }
      }
    }
    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
  }

  onImageUpload(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();

      reader.onload = (e) => {
        if (e.target?.result) {
          this.profileImageUrl = e.target.result as string; // Forcer le type string car readAsDataURL renvoie une string
          localStorage.setItem('profileImageUrl', this.profileImageUrl); // Stocker dans localStorage
        }
      };

      reader.readAsDataURL(file); // Utilise readAsDataURL pour une string base64
      console.log('Image uploaded:', file.name);
    }
  }

  triggerImageUpload() {
    const input = document.getElementById('imageUpload') as HTMLInputElement;
    if (input) {
      input.click();
    }
  }

  logout() {
    localStorage.removeItem('myToken');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    localStorage.removeItem('email');
    localStorage.removeItem('profileImageUrl');
    console.log('Logged out from profile');
    this.router.navigate(['/login']);
  }

  gotolist() {
    if (this.profileImageUrl) {
      localStorage.setItem('profileImageUrl', this.profileImageUrl); // Mise à jour finale
    }
    this.router.navigate(['/listmouvements']);
  }
}