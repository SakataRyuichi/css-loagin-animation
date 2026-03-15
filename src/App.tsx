import { DotPulseLoader } from './components/DotPulseLoader';

const ICON_CONTAINER_SIZE_PIXELS = 150;
const ICON_CONTAINER_PADDING_PIXELS = 10;

/**
 * アプリケーションのルートコンポーネント。
 * ローディングアイコンを中央に表示する。
 *
 * @returns アプリケーションのルート要素
 */
export const App = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div
        className="flex items-center justify-center shrink-0"
        style={{
          width: ICON_CONTAINER_SIZE_PIXELS,
          height: ICON_CONTAINER_SIZE_PIXELS,
          padding: ICON_CONTAINER_PADDING_PIXELS,
        }}
      >
        <DotPulseLoader />
      </div>
    </div>
  );
};
