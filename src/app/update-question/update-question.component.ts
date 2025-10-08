import { subscribe } from 'diagnostics_channel';
import { Component, OnInit } from '@angular/core';
import { CrudComponent } from '../crud/crud.component';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CrudService } from '../crud.service';
import { Router } from '@angular/router';
import { IQuestion } from '../i-question';
import { NgForm, FormsModule } from '@angular/forms';
import { ReusableComponentComponent } from "../reusable-component/reusable-component.component";


@Component({
  selector: 'app-update-question',
  imports: [FormsModule, ReusableComponentComponent],
  templateUrl: './update-question.component.html',
  styleUrl: './update-question.component.css'
})
export class UpdateQuestionComponent implements OnInit{
 
  

  constructor(private crud:CrudService,private activeroute:ActivatedRoute,private router:Router){}
  

  qid!:number;
  question: IQuestion = {
    id: 0,
    questionTitle: '',
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    rigthOne: '',
    difficultyLevel: '',
    category: ''
  };
  
 


  ngOnInit(): void {
   
    this.qid = +this.activeroute.snapshot.paramMap.get('id')!;
    
  
      this.crud.getQuestionById( this.qid ).subscribe(res=>{
        this.question=res;
      })


  }

  onCancel(){
    this.router.navigateByUrl('CRUD');
     
  }

  onUpdate(updateQuestion:NgForm){
    this.question = {
      questionTitle: updateQuestion.value.questionTitle,
      option1: updateQuestion.value.option1,
      option2: updateQuestion.value.option2,
      option3: updateQuestion.value.option3,
      option4: updateQuestion.value.option4,
      rigthOne: updateQuestion.value.rightOne,
      difficultyLevel: updateQuestion.value.difficultyLevel,
      category: updateQuestion.value.category,
      id: this.qid,
    };
   this.crud.updateQuestion(this.question).subscribe(res=>{
     window.alert("Question updated successfully!");
     this.router.navigateByUrl("CRUD");
   })  
  }
 



  
   

  }







