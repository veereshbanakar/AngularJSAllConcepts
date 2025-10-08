import { HttpClient } from '@angular/common/http';
import { subscribe } from 'diagnostics_channel';
import { Component, OnInit } from '@angular/core';
import { CrudService } from '../crud.service';
import { IQuestion } from '../i-question';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReusableComponentComponent } from "../reusable-component/reusable-component.component";


@Component({
  selector: 'app-crud',
  imports: [CommonModule, ReusableComponentComponent],
  templateUrl: './crud.component.html',
  styleUrl: './crud.component.css'
})
export class CrudComponent implements OnInit {
  
   parentProperty:string="well come to crud "

  addQuestion(question: any) {
    throw new Error('Method not implemented.');
  }

  allquestions:IQuestion[]=[];
  constructor(private crud:CrudService,private router:Router) {}

  getdata(){
    this.crud.getAllBooks().subscribe(res=>
    {
       this.allquestions=res;
    }
    )
  }

  ngOnInit(): void {
      this.getdata();
  }

  addNewQuestion(){
    this.router.navigateByUrl("add");
     
  }

  onUpdate(id:number){
     this.router.navigate(['updateQuestion',id]);
  }

  onView(id:number){
    this.router.navigate(['viewQuestion',id]);

  }

  onDelete(id: number) {
    if (window.confirm("Are you sure you want to delete this question?")) {
      this.crud.deleteById(id).subscribe({
        next: (res) => {
          window.alert("Question deleted successfully");
        
  
          this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
            this.router.navigate(['/CRUD']);
          });
        },
        error: (err) => {
          window.alert("Error deleting question: " + err.message);
        }
      });
    }
  }
  

  }



