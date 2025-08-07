import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { UserService } from '../service/user.service';
import { Mouvement } from '../Entites/Mouvement';
import { Article } from '../Entites/Article';
import { Fournisseur } from '../Entites/Fournisseur';
import { HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { TranslateService } from '../service/translate.service';
@Component({
  selector: 'app-bac-palette',
  templateUrl: './bac-palette.component.html',
  styleUrls: ['./bac-palette.component.css']
})
export class BacPaletteComponent implements OnInit {
  selectedFamily: string | null = null;
  selectedNom: string | null = null;
  selectedType: string | null = null;
  selectedDimension: string | null = null;
  selectedDate: string | null = null;
  selectedQuantity: number | null = null;
  selectedDestination: string | null = null;
  movementType: string | null = null;
  selectedFournisseurId: number | null = null;
  fournisseurs: Fournisseur[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private userService: UserService,
    public translateService: TranslateService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.movementType = params['movementType'] || 'Reception';
    });
    this.loadFournisseurs();
  }

  async loadFournisseurs() {
    try {
      this.fournisseurs = await this.userService.getFournisseurs().toPromise() || [];
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        console.error('Erreur lors de la récupération des fournisseurs :', error);
        alert('Une erreur est survenue lors de la récupération des fournisseurs.');
      }
      return;
    }
  }

  onSelectChange(family: string, event: Event) {
    const checkbox = event.target as HTMLInputElement;
    if (checkbox.checked) {
      this.selectedFamily = family;
      this.selectedType = null;
      this.selectedDimension = null;
      this.selectedDate = null;
      this.selectedQuantity = null;
      this.selectedDestination = null;
      this.selectedFournisseurId = null;
      const label = checkbox.parentElement;
      if (label) label.style.color = '#ff5722';
    } else if (!document.querySelectorAll(`input[name="select_${family.toLowerCase()}"]:checked`).length) {
      this.selectedFamily = null;
      const label = checkbox.parentElement;
      if (label) label.style.color = '#555';
    }
  }

  onTypeChange(family: string, event: Event) {
    if (this.selectedFamily === family) {
      const checkbox = event.target as HTMLInputElement;
      if (checkbox.checked) {
        this.selectedType = checkbox.value;
        const label = checkbox.parentElement;
        if (label) label.style.color = '#ff5722';
      } else {
        this.selectedType = null;
        const label = checkbox.parentElement;
        if (label) label.style.color = '#555';
      }
    }
  }

  onDimensionChange(family: string, event: Event) {
    if (this.selectedFamily === family) {
      const checkbox = event.target as HTMLInputElement;
      if (checkbox.checked) {
        this.selectedDimension = checkbox.value;
        const label = checkbox.parentElement;
        if (label) label.style.color = '#ff5722';
      } else {
        this.selectedDimension = null;
        const label = checkbox.parentElement;
        if (label) label.style.color = '#555';
      }
    }
  }

  onNomChange(family: string, event: Event) {
    if (this.selectedFamily === family) {
      const input = event.target as HTMLInputElement;
      this.selectedNom = input.value || null;
    }
  }

  onDateChange(family: string, event: Event) {
    if (this.selectedFamily === family) {
      const input = event.target as HTMLInputElement;
      this.selectedDate = input.value;
    }
  }

  onQuantityChange(family: string, event: Event) {
    if (this.selectedFamily === family) {
      const input = event.target as HTMLInputElement;
      this.selectedQuantity = input.valueAsNumber || 0;
    }
  }

  onDestinationChange(family: string, event: Event) {
    if (this.selectedFamily === family) {
      const input = event.target as HTMLInputElement;
      this.selectedDestination = input.value || '';
    }
  }

  onFournisseurChange(family: string, event: Event) {
    if (this.selectedFamily === family) {
      const select = event.target as HTMLSelectElement;
      this.selectedFournisseurId = parseInt(select.value, 10) || null;
    }
  }

 async saveMovement() {
  if (this.selectedFamily && this.selectedNom && this.selectedType && this.selectedDimension && this.selectedDate && this.selectedQuantity !== null && this.selectedDestination && this.selectedFournisseurId !== null) {
    let articles: Article[] | undefined;
    try {
      articles = await this.userService.getArticles().toPromise();
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        console.error('Erreur lors de la récupération des articles :', error);
        alert('Une erreur est survenue lors de la récupération des articles.');
      }
      return;
    }

    let articleId: number | undefined;
    if (articles && Array.isArray(articles)) {
      articleId = articles.find(a => 
        a.nom === this.selectedNom && 
        a.type === this.selectedType && 
        a.dimension === this.selectedDimension && 
        a.familleArticleId === (this.selectedFamily === 'Bac' ? 5 : 6)
      )?.id;
    }

    if (!articleId) {
      const newArticle: Article = {
        nom: this.selectedNom,
        type: this.selectedType,
        familleArticleId: this.selectedFamily === 'Bac' ? 5 : 6,
        dimension: this.selectedDimension
      };
      try {
        const response = await this.userService.addArticle(newArticle).toPromise();
        articleId = response.id;
      } catch (error) {
        if (error instanceof HttpErrorResponse) {
          console.error('Erreur lors de la création de l\'article :', error);
          alert(`Erreur lors de la création de l'article : ${error.error?.error || error.message}`);
        }
        return;
      }
    }

    const mouvement: Mouvement = {
      ArticleId: articleId!,
      FournisseurId: this.selectedFournisseurId,
      date: new Date(this.selectedDate),
      destination: this.selectedDestination,
      quantite: this.selectedQuantity,
      type: this.movementType || 'Reception'
    };

    try {
      const userId = localStorage.getItem('userId');
      if (!userId) {
        console.error('Aucun ID d\'utilisateur trouvé dans localStorage.');
        alert('Mouvement ajouté avec succès, mais l\'email n\'a pas pu être envoyé (ID utilisateur manquant).');
        await this.userService.addMouvement(mouvement).toPromise();
        this.router.navigate(['/listmouvements']);
        return;
      }

      const headers = new HttpHeaders().set('X-User-Id', userId);
      const response = await this.userService.addMouvement(mouvement, { headers }).toPromise();
      if (response.success) {
        if (response.emailSent) {
          alert('Mouvement ajouté avec succès et email envoyé !');
        } else {
          alert('Mouvement ajouté avec succès, mais l\'email n\'a pas pu être envoyé.');
        }
        this.router.navigate(['/listmouvements']);
      }
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        console.error('Erreur lors de l\'ajout du mouvement :', error);
        alert('Une erreur est survenue lors de l\'ajout du mouvement.');
      }
    }
  } else {
    alert('Veuillez remplir tous les champs, y compris le fournisseur et le nom.');
  }
}
}