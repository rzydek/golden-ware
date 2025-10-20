import type { Meta, StoryObj } from '@storybook/angular';
import { AvatarComponent } from './avatar';

const meta: Meta<AvatarComponent> = {
    component: AvatarComponent,
    title: 'Components/Avatar',
    tags: ['autodocs'],
    argTypes: {
        size: { control: 'select', options: ['sm', 'md', 'lg'] },
    },
};
export default meta;
type Story = StoryObj<AvatarComponent>;

export const Default: Story = {
    args: {
        src: 'https://i.pravatar.cc/150?img=32',
        alt: 'Jane Doe',
        size: 'md',
    },
    parameters: { docs: { source: { code: `<gw-avatar src="..." alt="Jane Doe" size="md"></gw-avatar>` } } },
};

export const Fallback: Story = {
    name: 'Fallback (No Image)',
    args: {
        src: undefined,
        size: 'lg',
    },
    parameters: { docs: { source: { code: `<gw-avatar size="lg"></gw-avatar>` } } },
};
