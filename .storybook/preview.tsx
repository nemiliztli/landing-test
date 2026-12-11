import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '../src/index.css';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    backgrounds: {
      options: {
        warm: { name: 'Warm white', value: 'var(--color-warm)' },
        ink: { name: 'Neutral black', value: 'var(--color-ink)' },
      },
    },
  },
  initialGlobals: { backgrounds: { value: 'warm' } },
});