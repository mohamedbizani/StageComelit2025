import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { NotificationService } from '../service/notification-service.service';
import { WebSocketService } from '../service/websocket.service';
import { NotificationManagerService } from '../service/notification-manager-service.service';
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, OnDestroy {
  username: string | null = null;
  profileImageUrl: string | null = null;
  showNotifications: boolean = false;
  notifications: { message: string, timestamp: Date }[] = [];
  currentLanguage: string = 'fr';

  constructor(
    private router: Router,
    private notificationService: NotificationService,
    private webSocketService: WebSocketService,
    private notificationManager: NotificationManagerService,
    private cdr: ChangeDetectorRef,
    public translateService: TranslateService
  ) {}

  ngOnInit() {
    this.username = localStorage.getItem('username') || 'Guest';
    this.profileImageUrl = localStorage.getItem('profileImageUrl') || 'assets/images/users/avatar-2.jpg';
    console.log('Subscribing to notification services, initial notifications:', this.notifications);

    this.notificationService.notification$.subscribe(message => {
      console.log('Received notification in Header (NotificationService):', message);
      this.notificationManager.addNotification(message);
    });

    this.webSocketService.getNotifications().subscribe(notification => {
      console.log('Received notification in Header (WebSocket):', notification);
      this.notificationManager.addNotification(notification.message);
    });

    this.notificationManager.notifications$.subscribe(notifications => {
      this.notifications = notifications;
      console.log('Notifications updated in component:', this.notifications);
      this.cdr.detectChanges();
    });

    const savedLanguage = localStorage.getItem('language') || 'fr';
    this.changeLanguage(savedLanguage);

    // Abonnement à l'événement de changement de langue
    this.translateService.languageChanged.subscribe(lang => {
      this.currentLanguage = lang;
      this.cdr.detectChanges();
    });
  }

  ngOnDestroy() {
    console.log('Component destroyed, notifications:', this.notifications);
    this.webSocketService.disconnect();
  }

  toggleNotifications() {
    console.log('Toggling notifications, showNotifications:', !this.showNotifications, 'Current notifications:', this.notifications);
    this.showNotifications = !this.showNotifications;
    if (this.showNotifications) {
      console.log('Notifications list opened manually, showing all notifications:', this.notifications);
    } else {
      console.log('Notifications list closed manually');
    }
    this.cdr.detectChanges();
  }

  closeNotifications() {
    this.showNotifications = false;
  }

  clearNotifications() {
    this.notificationManager.clearNotifications();
  }

  logout(event: Event) {
    event.preventDefault();
    localStorage.removeItem('myToken');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    localStorage.removeItem('profileImageUrl');
    console.log('Logged out');
    this.router.navigate(['/login']);
  }

  goToProfile(event: Event) {
    event.preventDefault();
    this.router.navigate(['/profile']);
    console.log('Navigating to profile for:', this.username);
  }

  changeLanguage(lang: string) {
    this.currentLanguage = lang;
    localStorage.setItem('language', lang);
    this.translateService.use(lang);
    this.cdr.detectChanges();
  }
}