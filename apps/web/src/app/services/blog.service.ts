import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BlogPost, BlogPostSummary } from '@golden-ware/models';

@Injectable({
    providedIn: 'root',
})
export class BlogService {
    private http = inject(HttpClient);
    private readonly apiUrl = '/api/blog';

    getPosts(): Observable<BlogPostSummary[]> {
        return this.http.get<BlogPostSummary[]>(this.apiUrl);
    }

    getPostBySlug(slug: string): Observable<BlogPost> {
        return this.http.get<BlogPost>(`${this.apiUrl}/${slug}`);
    }
}
