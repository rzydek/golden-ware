import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    imports: [CommonModule],
    selector: 'lib-header',
    templateUrl: './header.html',
})
export class HeaderComponent {
    @Input() navLinks: { label: string; href: string }[] = [
        { label: 'Home', href: '#' },
        { label: 'News', href: '#' },
        { label: 'Podcasts', href: '#' },
        { label: 'Resources', href: '#' },
    ];
}
