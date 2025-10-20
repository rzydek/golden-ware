import type { Meta, StoryObj } from '@storybook/angular';
import { HeroSectionComponent } from './hero-section';

const meta: Meta<HeroSectionComponent> = {
    component: HeroSectionComponent,
    title: 'UI/HeroSection',
    tags: ['autodocs'],
    parameters: { layout: 'centered' },
};
export default meta;
type Story = StoryObj<HeroSectionComponent>;

export const Default: Story = {
    args: {},
};
