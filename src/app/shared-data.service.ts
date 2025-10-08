import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { subscribe } from 'diagnostics_channel';

@Injectable({
  providedIn: 'root'
})
export class SharedDataService {

  API_URL="https://jsonplaceholder.typicode.com/posts";
  userdata = {
    id: 1,
    name: "jhon",
    email: "jhon@gmail.com",
    subscription:"basic"
  };

  constructor(private _http:HttpClient) {

   }

   getuserdata(){
   return  this._http.get(this.API_URL);
   }

  isEligibleForSubscription(){
     if(this.userdata.subscription=='basic' && this.userdata.email.endsWith("gmail.com"))
      return true;
    else
    return false;
  }
}
