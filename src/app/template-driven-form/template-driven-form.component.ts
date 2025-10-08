import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { User } from '../user';

@Component({
  selector: 'app-template-driven-form',
  imports: [FormsModule],
  templateUrl: './template-driven-form.component.html',
  styleUrl: './template-driven-form.component.css'
})
export class TemplateDrivenFormComponent implements OnInit {

userObject:User={};

onSubmit(user:NgForm){
  console.log(user.value.firstname);
  
}

  ngOnInit():void{
    // this.userObject={
    // firstname:"veeresh",
    // lastname:"banakar",
    // email:"veeresh@gamail.com",
    // password:"123",
    // isCheck:true,
   // }
     
  }


}
