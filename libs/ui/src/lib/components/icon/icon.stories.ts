import type { Meta, StoryObj } from '@storybook/angular';
import { IconComponent } from './icon';

const meta: Meta<IconComponent> = {
    component: IconComponent,
    title: 'Components/Icon',
    tags: ['autodocs'],
    argTypes: {
        name: {
            control: 'select',
            options: ['arrowRight', 'heart', 'eye', 'menu'],
        },
    },
    render: (args) => ({
        props: args,
        template: `<div class="h-8 w-8 text-brand-accent"><lib-icon [name]="name"></lib-icon></div>`,
    }),
};
export default meta;
type Story = StoryObj<IconComponent>;

export const ArrowRight: Story = {
    args: { name: 'arrowRight' },
    parameters: { docs: { source: { code: `<lib-icon name="arrowRight" class="h-6 w-6"></lib-icon>` } } },
};

export const Heart: Story = {
    args: { name: 'heart' },
    parameters: { docs: { source: { code: `<lib-icon name="heart" class="h-6 w-6"></lib-icon>` } } },
};

export const Menu: Story = {
    args: { name: 'menu' },
    parameters: { docs: { source: { code: `<lib-icon name="menu" class="h-6 w-6"></lib-icon>` } } },
};

export const UnknownIcon: Story = {
    name: 'Fallback (Unknown Icon)',
    args: { name: 'invalid-icon-name' },
    parameters: { docs: { source: { code: `<lib-icon name="invalid-icon-name"></lib-icon>` } } },
};
