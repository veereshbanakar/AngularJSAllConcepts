import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { UserComponent } from "./user/user.component";
import { DataBindingComponent} from "./data-binding/data-binding.component"
import { DirectiveComponent } from './directive/directive.component';
import { StructuralDirectiveNgforVsForComponent } from './structural-directive-ngfor-vs-for/structural-directive-ngfor-vs-for.component';
import { StructuralDirectiveNgSwitchVsSwitchComponent } from './structural-directive-ng-switch-vs-switch/structural-directive-ng-switch-vs-switch.component';
import { AttributeDirectivesComponent } from './attribute-directives/attribute-directives.component';
import { SignalsComponent } from './signals/signals.component';

@Component({
  selector: 'app-root',
  imports: [ RouterOutlet,
    RouterLink,
    RouterLinkActive,
    // UserComponent
    // ,DataBindingComponent
    // ,DirectiveComponent,
    // StructuralDirectiveNgforVsForComponent
    // ,StructuralDirectiveNgSwitchVsSwitchComponent
    // ,AttributeDirectivesComponent
    // ,SignalsComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'firstApp';
}
