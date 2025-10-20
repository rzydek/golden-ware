import { Component, input } from '@angular/core';
// Import necessary components
import { CardComponent } from '../card/card';
import { AvatarComponent } from '../../components/avatar/avatar';
import { BadgeComponent } from '../../components/badge/badge';
import { ButtonComponent } from '../../components/button/button';
import { IconComponent } from '../../components/icon/icon';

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
    imports: [CardComponent, AvatarComponent, BadgeComponent, ButtonComponent, IconComponent],
    templateUrl: './blog-post-card.html',
})
export class BlogPostCardComponent {
    public post = input.required<BlogPost>();
}
