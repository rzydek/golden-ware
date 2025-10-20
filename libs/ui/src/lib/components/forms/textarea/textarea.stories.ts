import type { Meta, StoryObj } from '@storybook/angular';
import { TextareaComponent } from './textarea';

const meta: Meta<TextareaComponent> = {
    component: TextareaComponent,
    title: 'Components/Forms/Textarea',
    tags: ['autodocs'],
    argTypes: {
        label: { control: 'text' },
        placeholder: { control: 'text' },
        rows: { control: 'number' },
        value: { control: 'text' },
        disabled: { control: 'boolean' },
    },
};
export default meta;
type Story = StoryObj<TextareaComponent>;

export const Default: Story = {
    args: {
        label: 'Your Message',
        placeholder: 'Enter your detailed message here...',
        rows: 4,
        value: '',
        disabled: false,
    },
    render: (args) => ({
        props: args,
        template: `<gw-textarea
            [label]="label"
            [placeholder]="placeholder"
            [rows]="rows"
            [(value)]="value"
            [disabled]="disabled"
        ></gw-textarea>`,
    }),
};
