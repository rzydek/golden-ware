import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
    stories: ['../src/lib/**/*.stories.@(js|jsx|ts|tsx|mdx)'],
    addons: [
        '@storybook/addon-essentials',
        '@storybook/addon-styling-webpack',
        '@storybook/addon-themes',
    ],
    framework: {
        name: '@storybook/angular',
        options: {},
    },
};

export default config;
