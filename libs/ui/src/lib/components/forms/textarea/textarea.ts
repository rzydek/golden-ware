import { Component, ChangeDetectionStrategy, input, output, booleanAttribute } from '@angular/core';

let nextId = 0;

@Component({
    selector: 'gw-textarea',
    standalone: true,
    templateUrl: './textarea.html',
    styleUrl: './textarea.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextareaComponent {
    public label = input<string>();
    public placeholder = input<string>('');
    public rows = input<number>(4);
    public value = input<string>('');
    public disabled = input(false, { transform: booleanAttribute });
    public id = input<string>(`gw-textarea-${nextId++}`);

    public valueChange = output<string>();

    onValueChange(event: Event): void {
        const target = event.target as HTMLTextAreaElement;
        this.valueChange.emit(target.value);
    }
}
