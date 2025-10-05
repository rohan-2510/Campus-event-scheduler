import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventService, CampusEvent } from '../../services/event';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EditEventDialog } from './edit-event-dialog';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatSnackBarModule, MatDialogModule],
  templateUrl: './event-list.html',
  styleUrl: './event-list.scss'
})
export class EventList {
  events: CampusEvent[] = [];

  constructor(private eventService: EventService, private snackBar: MatSnackBar, private dialog: MatDialog) {
    this.loadEvents();
  }

  loadEvents() {
    this.eventService.getEvents().subscribe(events => {
      this.events = events;
    });
  }

  deleteEvent(id: string | undefined) {
    if (!id) return;
    this.eventService.deleteEvent(id);
    this.snackBar.open('Event deleted successfully!', 'Close', { duration: 2000 });
    this.loadEvents();
  }

  editEvent(event: CampusEvent) {
    const dialogRef = this.dialog.open(EditEventDialog, {
      width: '400px',
      data: { ...event }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.eventService.updateEvent(event.id!, result).then(() => {
          this.snackBar.open('Event updated successfully!', 'Close', { duration: 2000 });
        });
      }
    });
  }
}
