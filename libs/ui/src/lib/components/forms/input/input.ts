import { Component, ChangeDetectionStrategy, input, output, booleanAttribute } from '@angular/core';

type InputType = 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url';

let nextId = 0;

@Component({
    selector: 'gw-input',
    standalone: true,
    templateUrl: './input.html',
    styleUrl: './input.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputComponent {
    public type = input<InputType>('text');
    public label = input<string>();
    public placeholder = input<string>('');
    public value = input<string>('');
    public disabled = input(false, { transform: booleanAttribute });
    public id = input<string>(`gw-input-${nextId++}`);

    public valueChange = output<string>();

    public onValueChange(event: Event): void {
        const target = event.target as HTMLInputElement;
        this.valueChange.emit(target.value);
    }
}
