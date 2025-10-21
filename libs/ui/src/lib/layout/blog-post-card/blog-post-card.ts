import { Component, input } from '@angular/core';
import { AvatarComponent, BadgeComponent, ButtonComponent, IconComponent } from '../../components';
import { CardComponent } from '../card/card';

export interface BlogPost {
    imageUrl: string;
    category: string;
    title: string;
    author: { name: string; avatarUrl: string };
    likes: number;
    comments: number;
}

@Component({
    selector: 'gw-blog-post-card',
    standalone: true,
    imports: [AvatarComponent, BadgeComponent, ButtonComponent, IconComponent, CardComponent],
    templateUrl: './blog-post-card.html',
})
export class BlogPostCardComponent {
    public post = input.required<BlogPost>();
}
