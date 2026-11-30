import { Injectable } from '@angular/core';

@Injectable({providedIn: 'root'})
export class Student {
    studentName = 'Mustafa';
    getName(){
        return this.studentName;
    }
    setName(name: string){
        this.studentName= name;
    }
}
