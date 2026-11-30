import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../student';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  standalone: true,
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  studentName ='';
  constructor (private service: Student){}
  login(){
    this.service.setName(this.studentName);
    alert('login successful');
  }
}
