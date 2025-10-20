import { Component, ChangeDetectionStrategy, input, computed, InputSignal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

@Component({
    selector: 'gw-avatar',
    standalone: true,
    imports: [CommonModule, NgOptimizedImage],
    templateUrl: './avatar.html',
    styleUrl: './avatar.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AvatarComponent {
    public src = input<string>() as InputSignal<string>;
    public alt = input<string>('User avatar');
    public size = input<'sm' | 'md' | 'lg'>('md');

    public sizeClasses = computed(
        () =>
            ({
                sm: 'h-8 w-8',
                md: 'h-10 w-10',
                lg: 'h-14 w-14',
            }[this.size()])
    );
}
