
import { Component } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';


@Component({
  selector: 'app-session-storage',
  imports: [],
  templateUrl: './session-storage.component.html',
  styleUrl: './session-storage.component.css'
})
export class SessionStorageComponent {


  constructor(private cookie:CookieService ){}


sessionValue:string="";
sessionLocal:string="";
cookievalue:string="";

clearSession() {
  sessionStorage.clear();
}

removeSession() {
  sessionStorage.removeItem("pass")
}

getSession() {
  this.sessionValue=sessionStorage.getItem("name")!;
  
}

setSession() {
  sessionStorage.setItem("name","veeresh");
   sessionStorage.setItem("pass","hello123")
 

}


//local storage

clearLocalSession() {
  localStorage.clear()

}
  removeLocalSession() {
    localStorage.removeItem("pass")

  }
  getLocalSession() {
    this.sessionLocal=localStorage.getItem("name")!

  }
  setLocalSession() {
  localStorage.setItem("name","suresh")
  localStorage.setItem("pass","hello123")
  }



  //cookie storage
  deleteCookie() {
    this.cookie.delete("name");
    }
    getCookie() {
    this.cookievalue=this.cookie.get("name")
    }
    setCookie() {
    this.cookie.set("name","kiran")
    }




}
