import { Component, OnInit } from '@angular/core';
import { ResourceServiceService } from '../resource-service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-resource-api',
  imports: [CommonModule],
  templateUrl: './resource-api.component.html',
  styleUrl: './resource-api.component.css'
})
export class ResourceApiComponent  implements OnInit{

  constructor(private rservice:ResourceServiceService){}
  apidata:any;

ngOnInit(): void {
    this.getData()
}

   getData(){
    //  this.rservice.getAllData().subscribe(res=>{
    //    this.apidata=res ;
    //  })
    this.apidata=this.rservice.rxResourceData;
   }

}
