import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EventService, CampusEvent } from '../../services/event';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-add-event',
  standalone: true,
  templateUrl: './add-event.html',
  styleUrls: ['./add-event.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ]
})
export class AddEvent {
  eventForm: FormGroup;
  submitted: boolean = false;

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.eventForm = this.fb.group({
      name: ['', Validators.required],
      date: ['', Validators.required],
      time: ['', Validators.required],
      venue: ['', Validators.required],
      description: ['']
    });
  }

  onSubmit(): void {
    if (this.eventForm.valid) {
      const newEvent: CampusEvent = {
        id: Date.now(),
        ...this.eventForm.value
      };

      this.eventService.addEvent(newEvent);
      this.snackBar.open('🎉 Event added successfully!', 'Close', { duration: 2500 });
      this.submitted = true;

      setTimeout(() => {
        this.eventForm.reset();
        this.router.navigate(['/event-list']);
        this.submitted = false;
      }, 1000);
    } else {
      this.snackBar.open('⚠️ Please fill all required fields.', 'Close', { duration: 2500 });
    }
  }
}
