import type { Meta, StoryObj } from '@storybook/react-vite';
import { DotPulseLoader } from './DotPulseLoader';

const meta: Meta<typeof DotPulseLoader> = {
  title: 'Components/DotPulseLoader',
  component: DotPulseLoader,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    dotCount: {
      control: { type: 'number', min: 2, max: 6 },
      description: 'ドットの数',
    },
    dotSize: {
      control: { type: 'number', min: 8, max: 48 },
      description: 'ドットのサイズ（px）',
    },
    gap: {
      control: { type: 'number', min: 4, max: 24 },
      description: 'ドット間の間隔（px）',
    },
    color: {
      control: 'color',
      description: 'ベース色',
    },
    accentColor: {
      control: 'color',
      description: 'パルス時のアクセント色',
    },
    duration: {
      control: { type: 'number', min: 0.3, max: 3, step: 0.1 },
      description: 'アニメーション1サイクルの秒数',
    },
    timingFunction: {
      control: 'select',
      options: ['ease', 'ease-in', 'ease-out', 'ease-in-out', 'linear'],
      description: 'アニメーションのイージング',
    },
  },
};

export default meta;

type Story = StoryObj<typeof DotPulseLoader>;

export const Default: Story = {};

export const CustomSize: Story = {
  args: {
    dotSize: 33,
    gap: 15,
  },
};

export const Slow: Story = {
  args: {
    duration: 2,
  },
};

export const Fast: Story = {
  args: {
    duration: 0.5,
  },
};

export const FourDots: Story = {
  args: {
    dotCount: 4,
  },
};

export const CustomColors: Story = {
  args: {
    color: '#93c5fd',
    accentColor: '#2563eb',
  },
};
