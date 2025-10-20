import { Component, ChangeDetectionStrategy, inject, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../button/button';
import { IconComponent } from '../icon/icon';

@Component({
    selector: 'gw-theme-toggle',
    standalone: true,
    imports: [CommonModule, ButtonComponent, IconComponent],
    templateUrl: './theme-toggle.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeToggleComponent {
    public selectedTheme = input<string>('light');
    public themeChange = output<string>();

    public toggleTheme(): void {
        const newTheme = this.selectedTheme() === 'light' ? 'dark' : 'light';
        this.themeChange.emit(newTheme);
    }
}
