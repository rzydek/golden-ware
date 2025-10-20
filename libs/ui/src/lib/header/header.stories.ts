import type { Meta, StoryObj } from '@storybook/angular';
import { HeaderComponent } from './header';

const meta: Meta<HeaderComponent> = {
    component: HeaderComponent,
    title: 'UI/Header',
    tags: ['autodocs'],
    parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<HeaderComponent>;

export const Default: Story = {
    args: {},
};
