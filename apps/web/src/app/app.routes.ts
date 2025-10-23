import { Route } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { BlogPostComponent } from './pages/blog-post/blog-post';
import { BlogListComponent } from './pages/blog-list/blog-list'; // <-- Import

export const appRoutes: Route[] = [
    {
        path: '',
        component: HomeComponent,
        pathMatch: 'full',
    },
    {
        path: 'blog',
        component: BlogListComponent,
    },
    {
        path: 'blog/:slug',
        component: BlogPostComponent,
    },
];
