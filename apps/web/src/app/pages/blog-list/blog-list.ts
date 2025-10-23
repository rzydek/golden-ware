import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { BlogService } from '../../services/blog.service';
import { BlogPostCardComponent } from '@golden-ware/ui';

@Component({
    selector: 'app-blog-list',
    standalone: true,
    imports: [CommonModule, BlogPostCardComponent],
    templateUrl: './blog-list.html',
    styleUrl: './blog-list.scss',
})
export class BlogListComponent {
    private blogService = inject(BlogService);

    public posts = toSignal(this.blogService.getPosts(), { initialValue: [] });
}
