import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

imports: [
  BrowserModule,
  FormsModule
]

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})


export class AppComponent implements OnInit {

  girlName = "My Love ❤️";

  targetDate = new Date('2026-03-13T00:00:00'); // change birthday

  days = 0;
  hours = 0;
  minutes = 0;
  seconds = 0;
  unlocked = false;

  onUnlock() {
  this.unlocked = true;
}

  ngOnInit() {
    setInterval(() => this.updateCountdown(), 1000);
  }

  updateCountdown() {
    const now = new Date().getTime();
    const diff = this.targetDate.getTime() - now;

    this.days = Math.floor(diff / (1000 * 60 * 60 * 24));
    this.hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    this.minutes = Math.floor((diff / (1000 * 60)) % 60);
    this.seconds = Math.floor((diff / 1000) % 60);
  }
}
