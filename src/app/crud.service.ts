import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IQuestion } from './i-question';
import { Observable } from 'rxjs';
import { NgForm } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class CrudService {
 
  

  base_url:string="http://localhost:8080/Question"
  constructor(private http:HttpClient) { }

  getAllBooks(){
    return this.http.get<IQuestion[]>(this.base_url+"/allQuestions")
  }

  // addQuestion(question:IQuestion){
  //   return this.http.post<string>(this.base_url+"/add",question)
     
  // }
  addQuestion(question: IQuestion): Observable<any> {
    return this.http.post(this.base_url + "/add", question);
  }

  updateQuestion(updateQuestion: IQuestion) {
    return this.http.patch(this.base_url+"/update/"+updateQuestion.id,updateQuestion)
    
  }


  getQuestionById(id:number){
   // return this.http.get<IQuestion>(this.base_url+"/get/"+id);
    return this.http.get<IQuestion>(`${this.base_url}/get/${id}`);
     
  }
  deleteById(id: number) :Observable<any> {
    return this.http.delete(this.base_url+"/delete/"+id);
  }
  
  }
  



