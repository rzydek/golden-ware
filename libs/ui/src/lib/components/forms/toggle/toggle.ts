import { Component, ChangeDetectionStrategy, input, output, booleanAttribute } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../../icon/icon';

let nextId = 0;

@Component({
    selector: 'gw-toggle',
    imports: [CommonModule, IconComponent],
    templateUrl: './toggle.html',
    styleUrl: './toggle.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToggleComponent {
    public label = input<string>();
    public checked = input(false, { transform: booleanAttribute });
    public disabled = input(false, { transform: booleanAttribute });

    public iconOn = input<string>();
    public iconOff = input<string>();

    public checkedChange = output<boolean>();

    public readonly id = `gw-toggle-${nextId++}`;

    toggleValue(): void {
        if (this.disabled()) return;
        this.checkedChange.emit(!this.checked());
    }
}
