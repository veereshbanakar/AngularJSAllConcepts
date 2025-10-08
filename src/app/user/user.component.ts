import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { RouterLink,Router } from '@angular/router';
import { SourceTextModule } from 'vm';




@Component({
  selector: 'app-user',
  imports: [RouterLink],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent implements OnChanges,OnInit,DoCheck,AfterContentInit,AfterContentChecked,AfterViewInit,AfterViewChecked,OnDestroy{

  constructor(private router:Router){
    console.log("constructer called")
  }

  

  ngOnChanges(changes: SimpleChanges): void {
      //use for componet input propery
      console.log("1. ngOnChanges() called");
  }



 ngOnInit(): void {
     //use for api call
     console.log("2. ngOnInit() called ");
 }
 ngDoCheck(): void {
     //use for every check detection
     console.log("3.onDoCheck() called");
 }
 ngAfterContentInit(): void {
     //use for ng content
     console.log("4. ngAfterContentInit() called");
 }

 
 ngAfterContentChecked(): void {
  console.log("5.ngAfterContentChecked() called");
     
 }

ngAfterViewInit(): void {
    console.log("6.ngafterviewinit() called");
}

ngAfterViewChecked(): void {
  console.log("7.ngafterviewchecked() called")
    
}

ngOnDestroy(): void {

  console.log("8.destory called")
    
}

onSubmit(){
  //this is will call the backend api for varification 
  console.log("user varified succesfully");
//  this.router.navigateByUrl("signals");
this.router.navigate(['signals']);
}

}

