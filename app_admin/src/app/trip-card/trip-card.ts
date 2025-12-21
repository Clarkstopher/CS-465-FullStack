import { Component, OnInit, Input } from '@angular/core';
import { CurrencyPipe, CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css',
})
export class TripCard implements OnInit {

  @Input() trip!: Trip;

  constructor(private router: Router) {}

  ngOnInit(): void {}

  public editTrip(code: string) {
    localStorage.setItem('tripCode', code);
    this.router.navigate(['edit-trip']);
  }

}