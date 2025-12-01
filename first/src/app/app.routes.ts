import { Routes } from '@angular/router';
import { Product } from './product/product';
import { Show } from './show/show';
import { Edit } from './edit/edit';
import { Home } from './home/home';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'new',component:Product},
    {path:'show',component:Show},
    {path:'edit',component:Edit}
];
