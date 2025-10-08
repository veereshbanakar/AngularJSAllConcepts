import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { of } from 'rxjs';
import { mapOneOrManyArgs } from 'rxjs/internal/util/mapOneOrManyArgs';
import { CustomPipe } from '../custom.pipe';
import { PurePipe } from '../pure.pipe';
import { ImpurePipe } from '../impure.pipe';

@Component({
  selector: 'app-built-in-pipes',
  imports: [CommonModule,CustomPipe,PurePipe,ImpurePipe],
  templateUrl: './built-in-pipes.component.html',
  styleUrl: './built-in-pipes.component.css'
})
export class BuiltInPipesComponent {
  angularPipes:string="use pipes in angular to format data in angular templates";
personData={
    name:"veeresh",
    age:23,
    city:"haveri"
}

currentdata:Date=new Date();
items=of(['apple','banana','mongo'])

mobileNumber:any=null;


}
