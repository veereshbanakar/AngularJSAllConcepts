import { NgFor } from '@angular/common';
import { Component, Directive } from '@angular/core';

@Component({
  selector: 'app-structural-directive-ngfor-vs-for',
  imports: [NgFor],
  templateUrl: './structural-directive-ngfor-vs-for.component.html',
  styleUrl: './structural-directive-ngfor-vs-for.component.css'
})
export class StructuralDirectiveNgforVsForComponent {
  employees:any[] =[  
    {empName:"john",empNub:101, empEmai:"john@gmai.com", empDept:"it"},
    {empName:"bob",empNub:102, empEmai:"bob@gmai.com", empDept:"it"},
    {empName:"peter",empNub:103, empEmai:"peter@gmai.com", empDept:"non-it"}

  ]

  company:string[]=[ "tcs","infosys","wipro"];

}
