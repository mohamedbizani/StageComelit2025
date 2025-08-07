import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit, ChangeDetectorRef, ElementRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Chart } from 'chart.js/auto';
import { FullCalendarComponent } from '@fullcalendar/angular';
import { CalendarOptions, EventInput, EventClickArg } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { Mouvement } from '../Entites/Mouvement';
import { TranslateService } from '../service/translate.service';

// Déclaration globale minimale
declare const google: any;

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy, AfterViewInit {
  userCount: number = 0;
  articleCount: number = 0;
  movementCount: number = 0;
  woodPercentage: number = 0;
  plasticPercentage: number = 0;
  expeditionCount: number = 0;
  receptionCount: number = 0;
  balanceResult: string = '';
  selectedMovement: Mouvement | null = null;
  isLoading: boolean = true;
  private donutChart: Chart | undefined;
  private familyUsageChart: Chart | undefined;
  private movementProgressChart: Chart | undefined;
  private movementRankingChart: Chart | undefined;
  private intervalId: any;
  @ViewChild('calendar') calendarComponent!: FullCalendarComponent;
  @ViewChild('movementMap') movementMapElement!: ElementRef; // Changé en 'movement-map' pour correspondre à l'ID
  private map: any = null; // Utilisation de 'any' temporaire

  calendarOptions: CalendarOptions = {
    initialView: 'dayGridMonth',
    plugins: [dayGridPlugin, interactionPlugin],
    events: [],
    eventContent: (arg) => ({ html: `<div>${arg.event.title}</div>` }),
    eventClick: this.handleEventClick.bind(this)
  };
  mouvements: Mouvement[] = [];

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    public translateService: TranslateService
  ) {}

  ngOnInit() {
    this.fetchData();
    this.intervalId = setInterval(() => this.fetchData(), 5000);

    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges();
    });
  }

  ngAfterViewInit() {
    this.updateChart();
    this.fetchFamilyStats();
    this.fetchMovementProgress();
    if (this.movementMapElement) {
      this.initMap(); // Initialisation de la carte uniquement si l'élément existe
    } else {
      console.error('movementMapElement is undefined. Check the template for #movement-map.');
    }
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
    if (this.donutChart) this.donutChart.destroy();
    if (this.familyUsageChart) this.familyUsageChart.destroy();
    if (this.movementProgressChart) this.movementProgressChart.destroy();
    if (this.movementRankingChart) this.movementRankingChart.destroy();
  }

  fetchData() {
    this.isLoading = true;
    this.http.get<{ count: number }>('https://localhost:7080/User/count').subscribe({
      next: data => this.userCount = data.count,
      error: err => console.error('Error fetching user count:', err)
    });

    this.http.get<{ count: number }>('https://localhost:7080/Article/count').subscribe({
      next: data => this.articleCount = data.count,
      error: err => console.error('Error fetching article count:', err)
    });

    this.http.get<{ count: number }>('https://localhost:7080/Mouvement/count').subscribe({
      next: data => this.movementCount = data.count,
      error: err => console.error('Error fetching movement count:', err)
    });

    this.http.get<{ wood: number; plastic: number }>('https://localhost:7080/Article/types/stats').subscribe({
      next: data => {
        const total = data.wood + data.plastic;
        this.woodPercentage = total > 0 ? Math.round((data.wood / total) * 100) : 0;
        this.plasticPercentage = total > 0 ? Math.round((data.plastic / total) * 100) : 0;
        this.updateChart();
      },
      error: err => console.error('Error fetching stats:', err)
    });

    this.http.get<Mouvement[]>('https://localhost:7080/Mouvement/byDate').subscribe({
      next: data => {
        this.mouvements = data.sort((a, b) => (b.quantite || 0) - (a.quantite || 0));
        this.expeditionCount = data.filter(m => m.type === 'Expedition').length;
        this.receptionCount = data.filter(m => m.type === 'Reception').length;
        this.balanceResult = this.expeditionCount > this.receptionCount ? 'Gain' : this.expeditionCount < this.receptionCount ? 'Perte' : 'Équilibre';
        const events: EventInput[] = data.map(movement => ({
          title: `Mvt ${movement.id}`,
          start: movement.date,
          allDay: true,
          extendedProps: { id: movement.id }
        }));
        this.calendarOptions.events = events;
        if (this.calendarComponent) {
          this.calendarComponent.getApi().removeAllEvents();
          this.calendarComponent.getApi().addEventSource(events);
        }
        this.updateMovementRankingChart();
        if (this.movementMapElement) {
          this.updateMap(); // Mettre à jour la carte uniquement si l'élément existe
        }
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: err => {
        console.error('Error fetching movements:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  fetchFamilyStats() {
    this.http.get<{ [key: string]: { bac: number; palette: number } }>('https://localhost:7080/Mouvement/family-usage-by-month').subscribe({
      next: data => {
        const labels = Object.keys(data).map(dateStr => new Date(dateStr).toLocaleString('default', { month: 'long', year: 'numeric' }));
        const bacData = Object.keys(data).map(dateStr => data[dateStr].bac);
        const paletteData = Object.keys(data).map(dateStr => data[dateStr].palette);
        this.updateFamilyUsageChart(labels, bacData, paletteData);
      },
      error: err => console.error('Error fetching family stats:', err)
    });
  }

  fetchMovementProgress() {
    this.http.get<{ [key: string]: { [key: string]: number } }>('https://localhost:7080/Mouvement/byMonthAndType').subscribe({
      next: data => {
        const months = Object.keys(data).sort();
        const labels = months.map(month => new Date(month).toLocaleString('default', { month: 'long' }));
        let cumulativeExpeditions = 0;
        let cumulativeReceptions = 0;
        const expeditionData = months.map(month => {
          cumulativeExpeditions += data[month]?.['Expedition'] || 0;
          return cumulativeExpeditions;
        });
        const receptionData = months.map(month => {
          cumulativeReceptions += data[month]?.['Reception'] || 0;
          return cumulativeReceptions;
        });
        this.updateMovementProgressChart(labels, expeditionData, receptionData);
      },
      error: err => console.error('Error fetching movement progress:', err)
    });
  }

  handleEventClick(info: EventClickArg) {
    const id = info.event.extendedProps['id'] as number;
    this.http.get<Mouvement>(`https://localhost:7080/Mouvement/GetMouvement/${id}`).subscribe({
      next: data => {
        this.selectedMovement = data;
        const modalElement = document.getElementById('movementDetailsModal');
        if (modalElement) {
          const bootstrap = (window as any).bootstrap;
          const modal = new bootstrap.Modal(modalElement);
          modal.show();
        }
      },
      error: err => console.error('Error fetching movement details:', err)
    });
  }

  updateChart() {
    const ctx = document.getElementById('donut-chart') as HTMLCanvasElement;
    if (ctx) {
      if (this.donutChart) this.donutChart.destroy();
      this.donutChart = new Chart(ctx, {
        type: 'doughnut',
        data: { labels: ['Bois', 'Plastique'], datasets: [{ data: [this.woodPercentage, this.plasticPercentage], backgroundColor: ['#4CAF50', '#2196F3'], borderWidth: 0 }] },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { font: { size: 14 }, boxWidth: 10, padding: 10 } }, tooltip: { callbacks: { label: (tooltipItem) => `${tooltipItem.label}: ${tooltipItem.raw}%` } } },
          layout: { padding: 10 }
        }
      });
    } else console.error('Canvas element not found');
  }

  updateFamilyUsageChart(labels: string[], bacData: number[], paletteData: number[]) {
    const ctx = document.getElementById('family-usage-chart') as HTMLCanvasElement;
    if (ctx) {
      if (this.familyUsageChart) this.familyUsageChart.destroy();
      this.familyUsageChart = new Chart(ctx, {
        type: 'bar',
        data: { labels, datasets: [{ label: 'Bac', data: bacData, backgroundColor: '#17A2B8', borderColor: '#17A2B8', borderWidth: 1 }, { label: 'Palette', data: paletteData, backgroundColor: '#FFC107', borderColor: '#FFC107', borderWidth: 1 }] },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { beginAtZero: true, title: { display: true, text: 'Count' } }, x: { title: { display: true, text: 'Month' } } },
          plugins: { legend: { position: 'top', labels: { font: { size: 14 }, boxWidth: 10, padding: 10 } }, tooltip: { callbacks: { label: (tooltipItem) => `${tooltipItem.label}: ${tooltipItem.raw}` } } },
          layout: { padding: 10 }
        }
      });
    } else console.error('Family usage canvas element not found');
  }

  updateMovementProgressChart(labels: string[], expeditionData: number[], receptionData: number[]) {
    const ctx = document.getElementById('movement-progress-chart') as HTMLCanvasElement;
    if (ctx) {
      if (this.movementProgressChart) this.movementProgressChart.destroy();
      this.movementProgressChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label: 'Expeditions',
              data: expeditionData,
              backgroundColor: 'rgba(255, 99, 132, 0.2)',
              borderColor: '#FF6384',
              borderWidth: 2,
              fill: false,
              stepped: true
            },
            {
              label: 'Receptions',
              data: receptionData,
              backgroundColor: 'rgba(54, 162, 235, 0.2)',
              borderColor: '#36A2EB',
              borderWidth: 2,
              fill: false,
              stepped: true
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: 'Cumulative Count'
              }
            },
            x: {
              title: {
                display: true,
                text: 'Month'
              }
            }
          },
          plugins: {
            legend: {
              position: 'top',
              labels: {
                font: { size: 14 },
                boxWidth: 10,
                padding: 10
              }
            },
            tooltip: {
              callbacks: {
                label: (tooltipItem) => `${tooltipItem.label}: ${tooltipItem.raw}`
              }
            }
          },
          layout: { padding: 10 }
        }
      });
    } else {
      console.error('Movement progress canvas element not found');
    }
  }

  updateMovementRankingChart() {
    const ctx = document.getElementById('movement-ranking-chart') as HTMLCanvasElement;
    if (ctx) {
      if (this.movementRankingChart) this.movementRankingChart.destroy();
      this.movementRankingChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: this.mouvements.map(m => `Mvt ${m.id}`),
          datasets: [{
            label: 'Quantity',
            data: this.mouvements.map(m => m.quantite || 0),
            backgroundColor: this.mouvements.map((_, i) => `hsl(${i * 30}, 70%, 50%)`),
            borderColor: this.mouvements.map((_, i) => `hsl(${i * 30}, 70%, 40%)`),
            borderWidth: 1,
            barPercentage: 0.8,
            categoryPercentage: 0.9
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: 'Quantity',
                font: { size: 14, weight: 'bold' }
              },
              ticks: { font: { size: 12 } }
            },
            x: {
              title: {
                display: true,
                text: 'Movement ID',
                font: { size: 14, weight: 'bold' }
              },
              ticks: { font: { size: 12 }, maxRotation: 45, minRotation: 45 }
            }
          },
          plugins: {
            legend: {
              display: true,
              position: 'top',
              labels: {
                font: { size: 14, weight: 'bold' },
                boxWidth: 15,
                padding: 15,
                generateLabels: (chart) => [{ text: 'Quantity', fillStyle: '#FF6384', strokeStyle: '#FF6384' }]
              }
            },
            tooltip: {
              callbacks: {
                label: (tooltipItem) => `${tooltipItem.label}: ${tooltipItem.raw} units`
              },
              backgroundColor: '#333',
              titleColor: '#fff',
              bodyColor: '#fff',
              borderColor: '#ddd',
              borderWidth: 1
            }
          },
          layout: { padding: { top: 10, bottom: 10, left: 10, right: 10 } },
          animation: { duration: 1000, easing: 'easeInOutQuad' }
        }
      });
    } else {
      console.error('Movement ranking canvas element not found');
    }
  }

  initMap() {
    const mapElement = this.movementMapElement?.nativeElement;
    if (mapElement && !this.map) {
      // Vérifier si l'API est prête
      if (typeof google === 'undefined' || !google.maps || !google.maps.Map) {
        console.error('Google Maps API not loaded. Retrying...');
        // Ajouter un intervalle pour réessayer
        const checkMapApi = setInterval(() => {
          if (google && google.maps && google.maps.Map) {
            clearInterval(checkMapApi);
            this.map = new google.maps.Map(mapElement, {
              center: { lat: 48.8566, lng: 2.3522 }, // Paris comme centre par défaut
              zoom: 4,
              mapTypeId: google.maps.MapTypeId.ROADMAP
            });
            this.updateMap(); // Mettre à jour la carte immédiatement
          }
        }, 500); // Vérifier toutes les 500ms
        setTimeout(() => {
          if (!this.map) {
            clearInterval(checkMapApi);
            console.error('Google Maps API failed to load after timeout.');
          }
        }, 10000); // Arrêter après 10 secondes
      } else {
        this.map = new google.maps.Map(mapElement, {
          center: { lat: 48.8566, lng: 2.3522 }, // Paris comme centre par défaut
          zoom: 4,
          mapTypeId: google.maps.MapTypeId.ROADMAP
        });
        this.updateMap(); // Mettre à jour la carte
      }
    }
  }

updateMap() {
  if (!this.map) return;

  // Supprimer les anciens marqueurs et polylines
  this.map.data.forEach((feature: any) => {
    this.map!.data.remove(feature);
  });
  const polylines: any[] = [];

  // Coordonnées de départ et de destination
  const sampleCoordinates: { [key: string]: { lat: number; lng: number } } = {
    'Paris': { lat: 48.8566, lng: 2.3522 },
    'Lyon': { lat: 45.7640, lng: 4.8357 },
    'Marseille': { lat: 43.2965, lng: 5.3698 },
    'Bordeaux': { lat: 44.8378, lng: -0.5792 },
    'Tunis': { lat: 36.8065, lng: 10.1815 }, // Tunis
    'Libye': { lat: 32.8872, lng: 13.1919 }   // Tripoli
  };

  // Tracer les trajets pour chaque mouvement
  this.mouvements.forEach(movement => {
    const origin = sampleCoordinates['Paris']; // Point de départ fixe (Paris)
    const destinationName = movement.destination || 'Paris'; // Utiliser la destination ou Paris par défaut
    const destination = sampleCoordinates[destinationName] || { lat: 48.8566, lng: 2.3522 }; // Fallback to Paris if unknown

    // Ajouter un marqueur pour le point de départ
    new google.maps.Marker({
      position: origin,
      map: this.map,
      title: 'Origin',
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 5,
        fillColor: '#FF0000',
        fillOpacity: 1,
        strokeWeight: 0
      }
    });

    // Ajouter un marqueur pour la destination avec l'ID du mouvement
    new google.maps.Marker({
      position: destination,
      map: this.map,
      title: `Mvt ${movement.id} - ${movement.destination || 'Unknown'}`,
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 5,
        fillColor: '#00FF00',
        fillOpacity: 1,
        strokeWeight: 0,
        label: {
          text: movement.id?.toString() || 'N/A', // Afficher l'ID ou 'N/A' si undefined
          color: '#000000',
          fontSize: '12px',
          fontWeight: 'bold'
        }
      }
    });

    // Tracer la polyline entre origine et destination
    const flightPath = new google.maps.Polyline({
      path: [origin, destination],
      geodesic: true,
      strokeColor: '#FF0000',
      strokeOpacity: 0.8,
      strokeWeight: 2,
      title: `Mvt ${movement.id} to ${movement.destination || 'Unknown'}`
    });

    flightPath.setMap(this.map);
    polylines.push(flightPath);
  });

  // Ajuster la vue pour inclure tous les points
  const bounds = new google.maps.LatLngBounds();
  this.mouvements.forEach(movement => {
    const destinationName = movement.destination || 'Paris';
    const destination = sampleCoordinates[destinationName] || { lat: 48.8566, lng: 2.3522 };
    bounds.extend(origin);
    bounds.extend(destination);
  });
  if (this.map) {
    this.map.fitBounds(bounds);
  }
}
}