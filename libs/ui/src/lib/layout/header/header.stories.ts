import type { Meta, StoryObj } from '@storybook/angular';
import { HeaderComponent } from './header';

const meta: Meta<HeaderComponent> = {
    component: HeaderComponent,
    title: 'Layout/Header',
    tags: ['autodocs'],
    argTypes: {
        appName: { control: 'text' },
        logoSrc: { control: 'text' },
        contactButtonText: { control: 'text' },
        navLinks: { control: 'object' },
    },
};
export default meta;

type Story = StoryObj<HeaderComponent>;

export const Default: Story = {
    name: 'Default Header',
    args: {
        appName: 'FutureTech',
        logoSrc: 'https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png',
        contactButtonText: 'Contact Us',
        navLinks: [
            { label: 'Home', href: '#' },
            { label: 'News', href: '#' },
            { label: 'Podcasts', href: '#' },
            { label: 'Resources', href: '#' },
        ],
    },
    parameters: {
        docs: {
            source: {
                code: `<lib-header></lib-header>`,
            },
        },
    },
};

export const Minimal: Story = {
    name: 'Minimal Header (No Logo)',
    args: {
        appName: 'My Blog',
        logoSrc: undefined,
        contactButtonText: 'Get In Touch',
        navLinks: [
            { label: 'About', href: '/about' },
            { label: 'Projects', href: '/projects' },
        ],
    },
    parameters: {
        docs: {
            source: {
                code: `
                    <lib-header
                        appName="My Blog"
                        contactButtonText="Get In Touch"
                        [navLinks]="[
                          { label: 'About', href: '/about' },
                          { label: 'Projects', href: '/projects' }
                        ]"
                    ></lib-header>
                `,
            },
        },
    },
};
