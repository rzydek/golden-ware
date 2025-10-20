import type { Meta, StoryObj } from '@storybook/angular';
import { BadgeComponent } from './badge';

const meta: Meta<BadgeComponent> = {
    component: BadgeComponent,
    title: 'Components/Badge',
    tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<BadgeComponent>;

export const Default: Story = {
    render: () => ({
        template: `<gw-badge>Healthcare</gw-badge>`,
    }),
    parameters: {
        docs: {
            source: {
                code: `<gw-badge>Healthcare</gw-badge>`,
            },
        },
    },
};
