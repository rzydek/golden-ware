import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlogPostSummary } from '@golden-ware/models';

import { AvatarComponent, BadgeComponent } from '../../components';

@Component({
    selector: 'gw-blog-post-card',
    imports: [CommonModule, RouterLink, BadgeComponent, AvatarComponent],
    templateUrl: './blog-post-card.html',
    styleUrl: './blog-post-card.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogPostCardComponent {
    public post = input.required<BlogPostSummary>();
    public surfaceLevel = input<'default' | 'raised'>('default');
}
