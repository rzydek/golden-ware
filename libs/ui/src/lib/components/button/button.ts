import { Component, ChangeDetectionStrategy, computed, input, booleanAttribute } from '@angular/core';
import { CommonModule } from '@angular/common';

type ButtonVariant = 'primary' | 'secondary' | 'link';

@Component({
    selector: 'lib-button',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './button.html',
    styleUrl: './button.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
    public variant = input<ButtonVariant>('primary');
    public disabled = input(false, { transform: booleanAttribute });

    public buttonClasses = computed(() => {
        const baseClasses = [
            'inline-flex',
            'items-center',
            'justify-center',
            'font-semibold',
            'rounded-md',
            'transition-colors',
            'focus:outline-none',
            'focus:ring-2',
            'focus:ring-brand-accent',
            'focus:ring-offset-2',
            'focus:ring-offset-brand-dark',
        ];

        const variantClasses = {
            primary: ['bg-brand-accent', 'text-brand-dark', 'hover:bg-amber-300'],
            secondary: ['bg-brand-surface', 'text-brand-text-light', 'hover:bg-gray-700'],
            link: ['text-brand-accent', 'hover:text-amber-300', 'p-0'],
        };

        const disabledClasses = this.disabled() ? ['opacity-50', 'cursor-not-allowed'] : [];

        const padding = this.variant() !== 'link' ? ['px-5', 'py-2'] : [];

        return [...baseClasses, ...variantClasses[this.variant()], ...padding, ...disabledClasses];
    });
}
