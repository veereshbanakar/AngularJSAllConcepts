import { routes } from './../../../../myApp/src/app/app.routes';
import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IQuestion } from '../i-question';
import { CrudService } from '../crud.service';
import { Router } from '@angular/router';
import { ReusableComponentComponent } from "../reusable-component/reusable-component.component";

@Component({
  selector: 'app-view-questions',
  imports: [ReusableComponentComponent],
  templateUrl: './view-questions.component.html',
  styleUrl: './view-questions.component.css'
})
export class ViewQuestionsComponent implements OnInit{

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
@Input() parentProperty: string="hello you are in view page"
  constructor(private active:ActivatedRoute,private crud:CrudService,private router:Router){}

  ngOnInit(): void {
    this.qid=this.active.snapshot.params['id']
  this.crud.getQuestionById(this.qid).subscribe(res=>
    this.question=res
  )
   
  }

  onClose(){
     this.router.navigateByUrl("CRUD");
  }



}
