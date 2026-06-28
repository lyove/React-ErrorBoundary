import React, { Component, ErrorInfo as ReactErrorInfo } from 'react';
import { createPortal } from 'react-dom';
import ErrorOverlay from './components/ErrorOverlay';
import { parseError } from './utils/parseError';
import type { ParsedError } from './types/types';

interface ErrorBoundaryState {
  errorId: number;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

// 全局错误收集器
const globalErrors: ParsedError[] = [];
let globalCurrentIndex = 0;
let globalShowOverlay = false;

// 全局状态更新回调列表
const stateChangeCallbacks: (() => void)[] = [];

export function addGlobalError(error: ParsedError) {
  const existingMessages = globalErrors.map(e => e.message);
  if (!existingMessages.includes(error.message)) {
    globalErrors.push(error);
    globalCurrentIndex = globalErrors.length - 1;
    globalShowOverlay = true;
    stateChangeCallbacks.forEach(cb => cb());
  }
}

export function clearGlobalErrors() {
  globalErrors.length = 0;
  globalCurrentIndex = 0;
  globalShowOverlay = false;
  stateChangeCallbacks.forEach(cb => cb());
}

export function getGlobalErrors() {
  return globalErrors;
}

export function getGlobalCurrentIndex() {
  return globalCurrentIndex;
}

export function getGlobalShowOverlay() {
  return globalShowOverlay;
}

export function setGlobalCurrentIndex(index: number) {
  globalCurrentIndex = index;
  stateChangeCallbacks.forEach(cb => cb());
}

export function setGlobalShowOverlay(show: boolean) {
  globalShowOverlay = show;
  stateChangeCallbacks.forEach(cb => cb());
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      errorId: 0,
    };
  }

  static getDerivedStateFromError(): Partial<ErrorBoundaryState> {
    // 返回一个新的 errorId 来触发重新渲染
    return {
      errorId: Date.now(),
    };
  }

  componentDidCatch(error: Error, errorInfo: ReactErrorInfo) {
    console.error('ErrorBoundary caught error:', error, errorInfo);
    const parsedError = parseError(error);
    addGlobalError(parsedError);
  }

  render() {
    const { children } = this.props;
    const { errorId } = this.state;
    
    // 使用 errorId 作为 key，捕获错误后重新挂载 children
    return (
      <React.Fragment key={errorId}>
        {children}
      </React.Fragment>
    );
  }
}

// 全局错误覆盖层组件
export function GlobalErrorOverlay() {
  const [, forceUpdate] = React.useReducer((x) => x + 1, 0);

  React.useEffect(() => {
    stateChangeCallbacks.push(forceUpdate);
    return () => {
      const index = stateChangeCallbacks.indexOf(forceUpdate);
      if (index !== -1) {
        stateChangeCallbacks.splice(index, 1);
      }
    };
  }, []);

  const overlayRoot = document.getElementById('error-overlay-root');
  const errors = getGlobalErrors();
  const currentIndex = getGlobalCurrentIndex();
  const showOverlay = getGlobalShowOverlay();
  const currentError = errors[currentIndex] || null;

  const goToPrevError = () => {
    setGlobalCurrentIndex(Math.max(0, currentIndex - 1));
  };

  const goToNextError = () => {
    setGlobalCurrentIndex(Math.min(errors.length - 1, currentIndex + 1));
  };

  const toggleOverlay = () => {
    setGlobalShowOverlay(!showOverlay);
  };

  const closeOverlay = () => {
    setGlobalShowOverlay(false);
  };

  const resetAll = () => {
    clearGlobalErrors();
  };

  if (!currentError || !overlayRoot) {
    return null;
  }

  return createPortal(
    <ErrorOverlay
      error={currentError}
      errors={errors}
      currentIndex={currentIndex}
      showOverlay={showOverlay}
      onToggleOverlay={toggleOverlay}
      onClose={closeOverlay}
      onReset={resetAll}
      onPrevError={goToPrevError}
      onNextError={goToNextError}
    />,
    overlayRoot
  );
}

export default ErrorBoundary;