import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { BlogPostCardComponent, ButtonComponent } from '@golden-ware/ui';
import { BlogService } from '../../services/blog.service';
import { ArchitectureDiagramComponent } from './architecture-diagram/architecture-diagram';

@Component({
    selector: 'app-home',
    imports: [CommonModule, ArchitectureDiagramComponent, ButtonComponent, BlogPostCardComponent, RouterLink],
    templateUrl: './home.html',
    styleUrl: './home.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
    private blogService = inject(BlogService);
    private allPosts = toSignal(this.blogService.getPosts(), { initialValue: [] });

    public latestPosts = computed(() => this.allPosts().slice(0, 3));
}
