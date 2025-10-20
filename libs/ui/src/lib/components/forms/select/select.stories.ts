import type { Meta, StoryObj } from '@storybook/angular';
import { SelectComponent, SelectOption } from './select';

const sampleOptions: SelectOption[] = [
    { value: 'tech', label: 'Technology' },
    { value: 'health', label: 'Healthcare' },
    { value: 'finance', label: 'Finance' },
];

const meta: Meta<SelectComponent> = {
    component: SelectComponent,
    title: 'Components/Forms/Select',
    tags: ['autodocs'],
    argTypes: {
        label: { control: 'text' },
        options: { control: 'object' },
        value: { control: 'text' },
        disabled: { control: 'boolean' },
    },
};
export default meta;
type Story = StoryObj<SelectComponent>;

export const Default: Story = {
    args: {
        label: 'Category',
        options: sampleOptions,
        value: 'health',
        disabled: false,
    },
    render: (args) => ({
        props: args,
        template: `<gw-select
            [label]="label"
            [options]="options"
            [(value)]="value"
            [disabled]="disabled"
        ></gw-select>`,
    }),
};
