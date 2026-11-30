import { Component } from '@angular/core';
import {Student} from '../student';
@Component({
  imports: [],
  standalone:true,
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  constructor(private service: Student){}
  get studentName(){
    return this.service.getName();
  }
}