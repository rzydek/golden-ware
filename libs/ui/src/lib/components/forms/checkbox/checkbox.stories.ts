import type { Meta, StoryObj } from '@storybook/angular';
import { CheckboxComponent } from './checkbox';

const meta: Meta<CheckboxComponent> = {
    component: CheckboxComponent,
    title: 'Components/Forms/Checkbox',
    tags: ['autodocs'],
    argTypes: {
        label: { control: 'text' },
        checked: { control: 'boolean' },
        disabled: { control: 'boolean' },
    },
};
export default meta;
type Story = StoryObj<CheckboxComponent>;

export const Default: Story = {
    args: {
        label: 'Accept terms and conditions',
        checked: false,
        disabled: false,
    },
    render: (args) => ({
        props: args,
        template: `<gw-checkbox
      [label]="label"
      [(checked)]="checked"
      [disabled]="disabled"
    ></gw-checkbox>`,
    }),
};
