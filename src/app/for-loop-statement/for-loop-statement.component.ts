import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-for-loop-statement',
  imports: [CommonModule],
  templateUrl: './for-loop-statement.component.html',
  styleUrl: './for-loop-statement.component.css'
})
export class ForLoopStatementComponent {
   usersObj:any={1:'Aarav',2:'Vivaan',3:'Aditya',4:'Vihaan',5:'Arjun',6:'Sai',7:'Reyansh',8:'Krishna',9:'Ishaan',10:'Shaurya',11:'Atharv',12:'Ayaan',13:'Kabir',14:'Rohan',15:'Rahul',16:'Amit',17:'Sohan',18:'Raj',19:'Karan',20:'Vikas',21:'Priya',22:'Ananya',23:'Sneha',24:'Pooja',25:'Neha',26:'Riya',27:'Kavya',28:'Aisha',29:'Meera',30:'Diya',31:'Simran',32:'Nisha',33:'Tina',34:'Sana',35:'Isha',36:'Payal',37:'Komal',38:'Anjali',39:'Muskan',40:'Shreya'};
   
  selectedIds: string="";
  getName: string="";

  handleSelectedName(event: any){ 
    this.selectedIds=event.target.value; 
    this.getName=this.usersObj[this.selectedIds];
    // console.log("event :::: ", this.usersObj[this.selectedIds])
  }
}
