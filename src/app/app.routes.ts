import { Routes } from '@angular/router';
import { UserComponent } from './user/user.component';
import { SignalsComponent } from './signals/signals.component';
import { DataBindingComponent } from './data-binding/data-binding.component';
import { DirectiveComponent } from './directive/directive.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { BuiltInPipesComponent } from './built-in-pipes/built-in-pipes.component';
import { TemplateDrivenFormComponent } from './template-driven-form/template-driven-form.component';
import { DonorComponent } from './donor/donor.component';
import { ReactiveFormComponent } from './reactive-form/reactive-form.component';
import { ProfileComponent } from './profile/profile.component';
import { CrudComponent } from './crud/crud.component';
import { AddQuestionComponent } from './add-question/add-question.component';
import { ViewQuestionsComponent } from './view-questions/view-questions.component';
import { UpdateQuestionComponent } from './update-question/update-question.component';
import { ResourceApiComponent } from './resource-api/resource-api.component';
import { ReusableComponentComponent } from './reusable-component/reusable-component.component';
import { SessionStorageComponent } from './session-storage/session-storage.component';

export const routes: Routes = [
    {path:"",component:UserComponent},
    {path:"user",component:UserComponent},
    {path:"signals",component:SignalsComponent},
    {path:"data-binding",component:DataBindingComponent},
    {path:"directive",component:DirectiveComponent},
    {path:"built-in-pipe",component:BuiltInPipesComponent},
    {path:"tdf",component:TemplateDrivenFormComponent},
    {path:"donor",component:DonorComponent},
    {path:"rf",component:ReactiveFormComponent},
    {path:"profile",component:ProfileComponent},
    {path:"CRUD",component: CrudComponent},
    {path:"add",component: AddQuestionComponent},
    {path:"viewQuestion/:id",component: ViewQuestionsComponent},
    {path:"updateQuestion/:id",component: UpdateQuestionComponent},
    {path:"resourceapi",component: ResourceApiComponent},
    {path:"reusable",component: ReusableComponentComponent},
    {path:"session",component: SessionStorageComponent},

    {path:"**",component:PageNotFoundComponent}


];
