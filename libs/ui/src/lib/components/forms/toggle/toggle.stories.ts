import type { Meta, StoryObj } from '@storybook/angular';
import { ToggleComponent } from './toggle';

const meta: Meta<ToggleComponent> = {
    component: ToggleComponent,
    title: 'Components/Forms/Toggle',
    tags: ['autodocs'],
    argTypes: {
        label: { control: 'text' },
        checked: { control: 'boolean' },
        disabled: { control: 'boolean' },
        iconOn: { control: 'select', options: ['sun', 'eye', 'heart', undefined] },
        iconOff: { control: 'select', options: ['moon', 'eye', 'heart', undefined] },
    },
};
export default meta;
type Story = StoryObj<ToggleComponent>;

export const Default: Story = {
    name: 'Default (No Icons)',
    args: {
        label: 'Enable Feature',
        checked: false,
        disabled: false,
    },
    render: (args) => ({
        props: args,
        template: `<gw-toggle [label]="label" [(checked)]="checked" [disabled]="disabled"></gw-toggle>`,
    }),
};

export const WithIcons: Story = {
    name: 'With Animated Icons',
    args: {
        label: 'Mode',
        checked: false,
        disabled: false,
        iconOn: 'sun',
        iconOff: 'moon',
    },
    render: (args) => ({
        props: args,
        template: `<gw-toggle
          [label]="label"
          [(checked)]="checked"
          [disabled]="disabled"
          [iconOn]="iconOn"
          [iconOff]="iconOff"
        ></gw-toggle>`,
    }),
};
