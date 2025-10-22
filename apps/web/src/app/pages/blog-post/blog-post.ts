import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { filter, switchMap, tap } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { BadgeComponent } from '@golden-ware/ui';
import { BlogService } from '../../services/blog.service';

@Component({
    selector: 'app-blog-post',
    imports: [CommonModule, BadgeComponent],
    templateUrl: './blog-post.html',
    styleUrl: './blog-post.scss',
})
export class BlogPostComponent {
    private route = inject(ActivatedRoute);
    private blogService = inject(BlogService);

    public post = toSignal(
        this.route.paramMap.pipe(
            filter((params) => params.has('slug')),
            // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
            switchMap((params) => this.blogService.getPostBySlug(params.get('slug')!)),
            tap((post) => {
                console.log(post);
            })
        )
    );
}
