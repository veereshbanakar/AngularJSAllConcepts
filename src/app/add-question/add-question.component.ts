import { subscribe } from 'diagnostics_channel';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IQuestion } from '../i-question';
import { CrudComponent } from '../crud/crud.component';
import { CrudService } from '../crud.service';
import { ReusableComponentComponent } from "../reusable-component/reusable-component.component";


@Component({
  selector: 'app-add-question',
  imports: [FormsModule, ReusableComponentComponent],
  templateUrl: './add-question.component.html',
  styleUrl: './add-question.component.css'
})
export class AddQuestionComponent {

    question?: IQuestion;
  

  constructor(private router:Router,private service:CrudService){}
  

  onCancel(){
    this.router.navigateByUrl('CRUD');
     
  }

  onAdd(addquestion: NgForm) {
   
    this.question = {
      questionTitle: addquestion.value.questionTitle,
      option1: addquestion.value.option1,
      option2: addquestion.value.option2,
      option3: addquestion.value.option3,
      option4: addquestion.value.option4,
      rigthOne: addquestion.value.rightOne,
      difficultyLevel: addquestion.value.difficultyLevel,
      category: addquestion.value.category,
      id: undefined
    };
    console.log(this.question)

    this.service.addQuestion(this.question).subscribe(res => {
      
      window.alert(res.message);
      this.router.navigateByUrl("CRUD");
      
    });
   

  }

  
  

  }


