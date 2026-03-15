import type { CSSProperties } from 'react';

const DEFAULT_DOT_COUNT = 3;
const DEFAULT_DOT_SIZE = 18;
const DEFAULT_GAP = 18;
const DEFAULT_COLOR = '#a3a3a3';
const DEFAULT_ACCENT_COLOR = '#131313';
const DEFAULT_DURATION = 0.8;
const DEFAULT_TIMING_FUNCTION = 'ease-in-out';
const ANIMATION_DELAY_MIN_SECONDS = -0.2;
const ANIMATION_DELAY_RANGE_SECONDS = 0.4;

type DotElementStyle = CSSProperties & {
  '--loader-color': string;
  '--loader-accent': string;
  '--loader-duration': string;
  '--loader-timing-function': string;
};

type DotPulseLoaderProps = {
  dotCount?: number;
  dotSize?: number;
  gap?: number;
  color?: string;
  accentColor?: string;
  duration?: number;
  timingFunction?: string;
};

/**
 * ドットのアニメーション遅延（秒）を算出する。
 * dotCount に応じて -0.2s ～ 0.2s の範囲で均等に配置し、波のように見せる。
 *
 * @param dotIndex - ドットのインデックス（0 始まり）
 * @param dotCount - ドットの総数
 * @returns アニメーション遅延（秒）
 */
const getAnimationDelay = (dotIndex: number, dotCount: number): number => {
  if (dotCount <= 1) return 0;
  const normalizedPosition = dotIndex / (dotCount - 1);
  return ANIMATION_DELAY_MIN_SECONDS + normalizedPosition * ANIMATION_DELAY_RANGE_SECONDS;
};

/**
 * ドットパルス型のローディングアイコン。
 * Tailwind の keyframes と CSS 変数で実装。
 *
 * @param props - コンポーネントの props
 * @param props.dotCount - ドットの数（デフォルト: 3）
 * @param props.dotSize - ドットのサイズ（px）（デフォルト: 10）
 * @param props.gap - ドット間の間隔（px）（デフォルト: 10）
 * @param props.color - ベース色（デフォルト: #131313）
 * @param props.accentColor - パルス時のアクセント色（デフォルト: #404040）
 * @param props.duration - アニメーション1サイクルの秒数（デフォルト: 1）
 * @param props.timingFunction - CSS の animation-timing-function（デフォルト: ease-in-out）
 * @returns ローディングアイコン要素
 */
export const DotPulseLoader = (props: DotPulseLoaderProps) => {
  const {
    dotCount = DEFAULT_DOT_COUNT,
    dotSize = DEFAULT_DOT_SIZE,
    gap = DEFAULT_GAP,
    color = DEFAULT_COLOR,
    accentColor = DEFAULT_ACCENT_COLOR,
    duration = DEFAULT_DURATION,
    timingFunction = DEFAULT_TIMING_FUNCTION,
  } = props;

  return (
    <div className={`flex items-center justify-center shrink-0 gap-[${gap}px]`}>
      {Array.from({ length: dotCount }, (_, dotIndex) => {
        const dotElementStyle: DotElementStyle = {
          width: `${dotSize}px`,
          height: `${dotSize}px`,
          '--loader-color': color,
          '--loader-accent': accentColor,
          '--loader-duration': `${duration}s`,
          '--loader-timing-function': timingFunction,
          animationDelay: `${getAnimationDelay(dotIndex, dotCount)}s`,
        };
        return (
          <div key={dotIndex} className="rounded-full animate-pulse-dot" style={dotElementStyle} />
        );
      })}
    </div>
  );
};
