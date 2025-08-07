// logs.component.ts
import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserService } from '../service/user.service'; // Adjust the path

interface Log {
  id: number;
  actionType: string;
  actionDate: string;
  userId: string | null;
}

@Component({
  selector: 'app-logs',
  templateUrl: './logs.component.html',
  styleUrls: ['./logs.component.css']
})
export class LogsComponent implements OnInit {
  logs: Log[] = [];
  isLoading: boolean = true;
  lastUpdated: Date = new Date();
  mostRepeatedAction: string | null = null;
  actionCount: number = 0;

  constructor(private http: HttpClient, private userService: UserService) {}

  ngOnInit() {
    this.fetchLogs();
  }

  fetchLogs() {
    this.isLoading = true;
    const headers = this.userService.getAuthHeaders(); // Ensure X-User-Id is set
    this.http.get<Log[]>('https://localhost:7080/Logs', { headers })
      .subscribe({
        next: (data) => {
          console.log('Raw log data:', data);
          this.logs = data;
          this.calculateMostRepeatedAction();
          this.isLoading = false;
          this.lastUpdated = new Date();
        },
        error: (err) => {
          console.error('Error fetching logs:', err);
          this.isLoading = false;
        }
      });
  }

  refreshLogs() {
    this.fetchLogs();
  }

  deleteLog(id: number) {
    this.logs = this.logs.filter(log => log.id !== id);
    this.calculateMostRepeatedAction();
    this.lastUpdated = new Date();
    console.log(`Deleted log with ID: ${id}`);
  }

  viewDetails(log: Log) {
    alert(`Log Details:\nID: ${log.id}\nAction: ${log.actionType}\nDate: ${log.actionDate}\nUser: ${this.getLoggedInUserId() || log.userId || 'N/A'}`);
  }

  private calculateMostRepeatedAction() {
    if (this.logs.length === 0) {
      this.mostRepeatedAction = null;
      this.actionCount = 0;
      return;
    }

    const actionFrequency = this.logs.reduce((acc, log) => {
      acc[log.actionType] = (acc[log.actionType] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number });

    this.mostRepeatedAction = Object.keys(actionFrequency).reduce((a, b) =>
      actionFrequency[a] > actionFrequency[b] ? a : b
    );
    this.actionCount = actionFrequency[this.mostRepeatedAction!];
  }

  // Method to get the logged-in userId from UserService
  getLoggedInUserId(): string | null {
    return this.userService.getUserId(); // Assumes UserService has this method
  }
}