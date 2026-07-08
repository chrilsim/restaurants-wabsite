import { Routes } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Home } from './home/home';
import { BookTable } from './book-table/book-table';
import { OrderOnline } from './order-online/order-online';
import { FoodDetail } from './food-detail/food-detail';

export const routes: Routes = [
    {path:"",redirectTo:"home",pathMatch:"full"},
    {path:"home",component:Home},
    {path:"book-table",component:BookTable},
    {path:"order-online",component:OrderOnline},
    {path:"food-detail",component:FoodDetail},
];
