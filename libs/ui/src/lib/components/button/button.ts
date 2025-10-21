import { Component, ChangeDetectionStrategy, computed, input, booleanAttribute } from '@angular/core';
import { CommonModule } from '@angular/common';

type ButtonVariant = 'primary' | 'secondary' | 'link' | 'icon';

@Component({
    selector: 'gw-button',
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
            'focus:ring-accent',
            'focus:ring-offset-2',
            'focus:ring-offset-background',
        ];

        const variantClasses = {
            primary: ['bg-accent', 'text-accent-foreground', 'hover:bg-accent/90'],
            secondary: [
                'bg-surface',
                'text-foreground',
                'hover:bg-white/10 dark:hover:bg-black/10',
                'ring-1',
                'ring-inset',
                'ring-border',
            ],
            link: ['text-accent', 'hover:text-accent/90', 'p-0'],
            icon: [
                'rounded-full',
                'bg-surface',
                'text-muted-foreground',
                'hover:bg-accent hover:text-accent-foreground',
                'ring-1',
                'ring-inset',
                'ring-border',
            ],
        };

        const disabledClasses = this.disabled() ? ['opacity-50', 'cursor-not-allowed'] : [];

        const padding = {
            primary: ['px-5', 'py-2'],
            secondary: ['px-5', 'py-2'],
            link: [],
            icon: ['p-3'],
        }[this.variant()];

        return [...baseClasses, ...variantClasses[this.variant()], ...padding, ...disabledClasses];
    });
}
