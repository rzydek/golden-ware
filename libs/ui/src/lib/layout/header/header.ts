import { Component, ChangeDetectionStrategy, input, output, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent, IconComponent, ToggleComponent } from '../../components';

export interface NavLink {
    label: string;
    href: string;
}

@Component({
    selector: 'gw-header',
    standalone: true,
    imports: [CommonModule, ButtonComponent, IconComponent, ToggleComponent],
    templateUrl: './header.html',
    styleUrl: './header.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
    public selectedTheme = input<'dark' | 'light'>('dark');
    public appName = input<string>('GoldenWare');
    public logoSrc = input<string | undefined>(undefined);
    public contactButtonText = input<string>('Contact Us');
    public themeChanged = output<string>();

    public isThemeChecked = computed(() => this.selectedTheme() === 'dark');

    public navLinks = input<NavLink[]>([
        { label: 'Home', href: '#' },
        { label: 'Blog', href: '/blog' },
        { label: 'Contact', href: '#' },
    ]);

    public onThemeToggle(isDarkMode: boolean): void {
        const newTheme = isDarkMode ? 'dark' : 'light';
        this.themeChanged.emit(newTheme);
    }
}
