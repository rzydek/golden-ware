import { Component, ChangeDetectionStrategy, input, output, booleanAttribute } from '@angular/core';
import { CommonModule } from '@angular/common';

let nextId = 0;

@Component({
    selector: 'gw-checkbox',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './checkbox.html',
    styleUrl: './checkbox.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckboxComponent {
    public label = input.required<string>();
    public checked = input(false, { transform: booleanAttribute });
    public disabled = input(false, { transform: booleanAttribute });
    public id = input<string>(`gw-checkbox-${nextId++}`);

    public checkedChange = output<boolean>();

    toggleValue(): void {
        if (this.disabled()) return;
        this.checkedChange.emit(!this.checked());
    }
}
