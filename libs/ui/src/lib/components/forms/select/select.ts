import { Component, ChangeDetectionStrategy, input, output, booleanAttribute, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OverlayModule } from '@angular/cdk/overlay';
import { A11yModule } from '@angular/cdk/a11y';

export interface SelectOption {
    value: any;
    label: string;
}

let nextId = 0;

@Component({
    selector: 'gw-select',
    standalone: true,
    imports: [CommonModule, OverlayModule, A11yModule],
    templateUrl: './select.html',
    styleUrl: './select.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectComponent {
    public label = input<string>();
    public placeholder = input<string>('Select an option');
    public options = input.required<SelectOption[]>();
    public value = input<any>();
    public disabled = input(false, { transform: booleanAttribute });
    public id = input<string>(`gw-select-${nextId++}`);

    public valueChange = output<any>();

    public isOpen = signal(false);

    public displayValue = computed(() => {
        const selectedOption = this.options().find((opt) => opt.value === this.value());
        return selectedOption ? selectedOption.label : this.placeholder();
    });

    toggleDropdown(): void {
        if (this.disabled()) return;
        this.isOpen.update((open) => !open);
    }

    closeDropdown(): void {
        this.isOpen.set(false);
    }

    selectOption(option: SelectOption): void {
        if (this.disabled()) return;
        this.valueChange.emit(option.value);
        this.closeDropdown();
    }
}
