import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ButtonComponent } from '../../components/button/button';
import { IconComponent } from '../../components/icon/icon';

export interface NavLink {
    label: string;
    href: string;
}

@Component({
    selector: 'lib-header',
    standalone: true,
    imports: [CommonModule, ButtonComponent, IconComponent],
    templateUrl: './header.html',
    styleUrl: './header.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
    public appName = input<string>('FutureTech');
    public logoSrc = input<string | undefined>(undefined);
    public contactButtonText = input<string>('Contact Us');

    public navLinks = input<NavLink[]>([
        { label: 'Home', href: '#' },
        { label: 'News', href: '#' },
        { label: 'Podcasts', href: '#' },
        { label: 'Resources', href: '#' },
    ]);
}
