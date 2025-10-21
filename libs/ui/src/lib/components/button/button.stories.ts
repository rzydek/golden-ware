import type { Meta, StoryObj } from '@storybook/angular';
import { ButtonComponent } from './button';

const meta: Meta<ButtonComponent & { content: string }> = {
    component: ButtonComponent,
    title: 'Components/Button',
    tags: ['autodocs'],

    argTypes: {
        variant: {
            control: 'select',
            options: ['primary', 'secondary', 'link', 'icon'],
        },
        disabled: {
            control: 'boolean',
        },
        content: {
            control: 'text',
            name: 'Label',
        },
    },

    render: (args) => ({
        props: args,
        template: `<gw-button [variant]="variant" [disabled]="disabled">{{ content }}</gw-button>`,
    }),
};
export default meta;

type Story = StoryObj<ButtonComponent & { content: string }>;

export const Primary: Story = {
    args: {
        variant: 'primary',
        disabled: false,
        content: 'Primary Button',
    },
    parameters: {
        docs: {
            source: {
                code: `<gw-button variant="primary">Primary Button</gw-button>`,
            },
        },
    },
};

export const Secondary: Story = {
    args: {
        variant: 'secondary',
        disabled: false,
        content: 'Secondary Button',
    },
    parameters: {
        docs: {
            source: {
                code: `<gw-button variant="secondary">Secondary Button</gw-button>`,
            },
        },
    },
};

export const Link: Story = {
    args: {
        variant: 'link',
        disabled: false,
        content: 'Link Button',
    },
    parameters: {
        docs: {
            source: {
                code: `<gw-button variant="link">Link Button</gw-button>`,
            },
        },
    },
};

export const Icon: Story = {
    args: {
        variant: 'icon',
        disabled: false,
        content: '<gw-icon name="star"></gw-icon>',
    },
    parameters: {
        docs: {
            source: {
                code: `<gw-button variant="icon">Icon Button</gw-button>`,
            },
        },
    },
};

export const Disabled: Story = {
    name: 'Disabled Primary Button',
    args: {
        variant: 'primary',
        disabled: true,
        content: 'Disabled Button',
    },
    parameters: {
        docs: {
            source: {
                code: `<gw-button variant="primary" disabled>Disabled Button</gw-button>`,
            },
        },
    },
};
