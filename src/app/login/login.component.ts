import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  password = '';
  wrong = false;

  secret = 'PreeeAviii1329'; // change this

  @Output() unlocked = new EventEmitter<boolean>();

  unlock() {
    if (this.password === this.secret) {
      this.wrong = false;
      this.unlocked.emit(true);
    } else {
      this.wrong = true;
    }
  }
}
