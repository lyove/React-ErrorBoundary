import { GlobalErrorOverlay, clearGlobalErrors, addGlobalError } from './components/ErrorBoundary';
import { parseError } from './components/ErrorBoundary/utils/parseError';

const errorMessages = [
  'Database connection failed: host is required',
  'API key is missing: Please provide a valid API key',
  'Authentication failed: Invalid credentials provided',
  'Configuration error: supabaseKey are required!',
  'Maximum retry attempts exceeded: Service unavailable',
];

function App() {
  const handleTriggerAll = () => {
    clearGlobalErrors();
    // 直接触发所有错误
    errorMessages.forEach((msg, index) => {
      const error = new Error(msg);
      const parsedError = parseError(error);
      // 为每个错误添加不同的调用栈帧
      parsedError.frames = [
        {
          methodName: `Component${index + 1}.render`,
          file: `src/components/BrokenComponent${index + 1}.tsx`,
          lineNumber: 10 + index,
          column: 5,
        },
        {
          methodName: 'finishClassComponent',
          file: 'node_modules/react-dom/cjs/react-dom.development.js',
          lineNumber: 17485,
          column: 31,
        },
        {
          methodName: 'performUnitOfWork',
          file: 'node_modules/react-dom/cjs/react-dom.development.js',
          lineNumber: 19730,
          column: 18,
        },
      ];
      parsedError.message = msg;
      parsedError.fileName = `src/components/BrokenComponent${index + 1}.tsx`;
      addGlobalError(parsedError);
    });
  };

  const handleReset = () => {
    clearGlobalErrors();
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Next.js Error Boundary Demo</h1>
        <p>Click the button below to trigger multiple errors</p>
      </header>
      <main className="app-main">
        <div className="app-button-group">
          <button 
            onClick={handleTriggerAll}
            className="app-button app-button--error"
          >
            Trigger All Errors
          </button>
          <button 
            onClick={handleReset}
            className="app-button app-button--reset"
          >
            Reset
          </button>
        </div>
        {/* 示例组件 */}
        <div className='test-components-group'>
          <div className="test-component">
            <h3>Component #1</h3>
            <p className="test-component__description">Database connection component</p>
          </div>
          <div className="test-component">
            <h3>Component #2</h3>
            <p className="test-component__description">API key configuration component</p>
          </div>
          <div className="test-component">
            <h3>Component #3</h3>
            <p className="test-component__description">Authentication service component</p>
          </div>
          <div className="test-component">
            <h3>Component #4</h3>
            <p className="test-component__description">Configuration manager component</p>
          </div>
          <div className="test-component">
            <h3>Component #5</h3>
            <p className="test-component__description">Retry service component</p>
          </div>
        </div>
      </main>
      {/* 全局错误覆盖层，始终在最顶层 */}
      <GlobalErrorOverlay />
    </div>
  );
}

export default App;