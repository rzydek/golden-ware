import type { Meta, StoryObj } from '@storybook/angular';
import { CardComponent } from './card';

const meta: Meta<CardComponent> = {
    component: CardComponent,
    title: 'Layout/Card',
    tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<CardComponent>;

export const Default: Story = {
    render: () => ({
        template: `
            <gw-card>
                <h3 class="text-xl font-bold mb-2">Card Title</h3>
                <p class="text-brand-text-muted">This is the content inside a basic card.</p>
            </gw-card>
        `,
    }),
    parameters: {
        docs: {
            source: {
                code: `
                    <gw-card>
                      <h3 class="text-xl font-bold mb-2">Card Title</h3>
                      <p class="text-brand-text-muted">This is the content inside a basic card.</p>
                    </gw-card>
                `,
            },
        },
    },
};
