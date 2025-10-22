import { Route } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { BlogPostComponent } from './pages/blog-post/blog-post'; // <-- Import

export const appRoutes: Route[] = [
    {
        path: '',
        component: HomeComponent,
        pathMatch: 'full',
    },
    {
        path: 'blog/:slug',
        component: BlogPostComponent,
    },
];
