import { Routes } from '@angular/router';
import { HdAccountComponent } from './modules/hd-account/hd-account.component';
import { SimpleAccountComponent } from './modules/simple-account/simple-account.component';
import { StartComponent } from './modules/start/start.component';

export const AppRoutes: Routes = [
    {
        path: '',
        component: StartComponent,
    },
    {
        path: 'simple-account',
        component: SimpleAccountComponent,
    },
    {
        path: 'hd-account',
        component: HdAccountComponent,
    },
];
