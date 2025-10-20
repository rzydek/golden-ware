import type { Meta, StoryObj } from '@storybook/angular';
import { InputComponent } from './input';

const meta: Meta<InputComponent> = {
    component: InputComponent,
    title: 'Components/Forms/Input',
    tags: ['autodocs'],
    argTypes: {
        type: {
            control: 'select',
            options: ['text', 'email', 'password', 'number'],
        },
        label: { control: 'text' },
        placeholder: { control: 'text' },
        value: { control: 'text' },
        disabled: { control: 'boolean' },
    },
};
export default meta;
type Story = StoryObj<InputComponent>;

export const Default: Story = {
    args: {
        type: 'text',
        label: 'Email Address',
        placeholder: 'john.doe@example.com',
        value: '',
        disabled: false,
    },
    render: (args) => ({
        props: args,
        template: `<gw-input
            [type]="type"
            [label]="label"
            [placeholder]="placeholder"
            [(value)]="value"
            [disabled]="disabled"
        ></gw-input>`,
    }),
};
