[English](./README.md)

# ErrorBoundary 组件

一个复制 Next.js 错误覆盖层样式和交互的 React 错误边界组件，为 React 应用提供专业的错误处理体验。

![Error Boundary Demo](https://raw.githubusercontent.com/lyove/React-ErrorBoundary/master/ScreenShot.png)

## 特性

- **视觉一致性**：像素级复刻 Next.js 错误覆盖层设计
- **错误分页**：支持多个错误，提供上一个/下一个导航功能
- **全局错误管理**：集中式错误收集和状态管理
- **Portal 渲染**：在主组件树之外渲染错误覆盖层，确保正确的 z-index 层级
- **开发者友好**：包含 DevIndicator，方便快速查看错误和切换控制
- **丰富的错误展示**：显示错误消息、代码框架和调用栈信息
- **交互控件**：复制错误、全屏切换和文档链接

## 安装

ErrorBoundary 组件位于 `src/components/ErrorBoundary/`，包含以下文件：

```
ErrorBoundary/
├── index.tsx                    # 主入口文件，包含 ErrorBoundary 类和 GlobalErrorOverlay
├── index.css                    # 组件样式
├── components/
│   ├── ErrorOverlay.tsx        # 主覆盖层容器
│   ├── ErrorOverlayNav.tsx     # 包含上一个/下一个按钮的导航组件
│   ├── ErrorMessage.tsx        # 错误消息展示
│   ├── CodeFrame.tsx           # 带有语法高亮的代码框架
│   ├── CallStack.tsx           # 调用栈展示
│   ├── DevIndicator.tsx        # 红色浮动指示器，显示错误数量
│   ├── Dialog.tsx              # 对话框包装组件
│   ├── DropdownMenu.tsx        # 操作下拉菜单
│   ├── ErrorTypeLabel.tsx     # 错误类型标签组件
│   └── ErrorOverlayToolbar.tsx # 工具栏，包含复制、文档、全屏按钮
├── types/
│   └── types.ts                # TypeScript 类型定义
└── utils/
    └── parseError.ts           # 错误解析工具函数
```

## 使用方法

### 1. 设置 HTML 容器

在你的 HTML 中添加一个覆盖层根元素（例如，在 `index.html` 中或动态创建）：

```html
<div id="error-overlay-root"></div>
```

### 2. 导入样式

在你的主入口文件中导入 ErrorBoundary 样式：

```tsx
import './components/ErrorBoundary/index.css';
```

### 3. 包装你的应用

使用 `ErrorBoundary` 组件包装你的应用：

```tsx
import { ErrorBoundary, GlobalErrorOverlay } from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <YourApp />
      <GlobalErrorOverlay />
    </ErrorBoundary>
  );
}
```

### 4. 手动添加错误（可选）

你可以手动向全局错误集合添加错误：

```tsx
import { addGlobalError, clearGlobalErrors } from './components/ErrorBoundary';
import { parseError } from './components/ErrorBoundary/utils/parseError';

function triggerErrors() {
  // 清除现有错误
  clearGlobalErrors();

  // 添加新错误
  const error = new Error('Database connection failed');
  const parsedError = parseError(error);
  
  // 可选：自定义解析后的错误
  parsedError.frames = [
    {
      methodName: 'MyComponent.render',
      file: 'src/components/MyComponent.tsx',
      lineNumber: 42,
      column: 15,
    },
  ];
  
  addGlobalError(parsedError);
}
```

## API

### 组件

#### `<ErrorBoundary>`

一个 React 类组件，用于捕获其子组件树中任何位置的 JavaScript 错误。

**Props：**
| 属性 | 类型 | 必填 | 描述 |
|------|------|------|------|
| children | ReactNode | 是 | 要包装的子组件 |

**行为：**
- 捕获渲染期间、生命周期方法中和子组件构造函数中的错误
- 将错误记录到控制台
- 将捕获的错误添加到全局错误集合
- 错误后重新挂载子组件以允许恢复

#### `<GlobalErrorOverlay>`

一个函数组件，使用 React Portal 渲染错误覆盖层。

**特性：**
- 在 DOM 树顶部渲染，确保正确的 z-index 层级
- 显示当前错误，支持分页
- 根据全局状态显示/隐藏覆盖层

### 函数

#### `addGlobalError(error: ParsedError): void`

向全局错误集合添加一个新错误。重复的错误（按消息判断）将被忽略。

```tsx
import { addGlobalError } from './components/ErrorBoundary';
import { parseError } from './components/ErrorBoundary/utils/parseError';

const error = new Error('Something went wrong');
addGlobalError(parseError(error));
```

#### `clearGlobalErrors(): void`

清除全局集合中的所有错误并隐藏覆盖层。

```tsx
import { clearGlobalErrors } from './components/ErrorBoundary';

clearGlobalErrors();
```

#### `getGlobalErrors(): ParsedError[]`

返回当前收集的错误数组。

```tsx
import { getGlobalErrors } from './components/ErrorBoundary';

const errors = getGlobalErrors();
console.log(`Total errors: ${errors.length}`);
```

#### `getGlobalCurrentIndex(): number`

返回当前显示的错误索引。

```tsx
import { getGlobalCurrentIndex } from './components/ErrorBoundary';

const currentIndex = getGlobalCurrentIndex();
```

#### `setGlobalCurrentIndex(index: number): void`

设置当前错误索引用于导航。

```tsx
import { setGlobalCurrentIndex } from './components/ErrorBoundary';

// 导航到下一个错误
setGlobalCurrentIndex(currentIndex + 1);
```

#### `setGlobalShowOverlay(show: boolean): void`

显示或隐藏错误覆盖层。

```tsx
import { setGlobalShowOverlay } from './components/ErrorBoundary';

// 隐藏覆盖层
setGlobalShowOverlay(false);
```

### 类型

#### `ParsedError`

```tsx
interface ParsedError {
  message: string;        // 错误消息
  stack: string;          // 完整堆栈跟踪
  frames: StackFrame[];    // 解析后的堆栈帧
  codeFrame?: string;      // 可选代码片段
  errorLine?: number;      // 错误发生的行号
  fileName?: string;       // 错误发生的文件
}
```

#### `StackFrame`

```tsx
interface StackFrame {
  file: string | null;        // 文件路径
  methodName: string | null;  // 函数/方法名称
  lineNumber: number | null;  // 行号
  column: number | null;      // 列号
}
```

## 错误覆盖层特性

### 导航
- **上一个/下一个按钮**：在左上角在多个错误之间导航
- **错误计数器**：显示当前错误索引和总数（例如，"1/3"）

### 代码框架
- 显示错误行周围的源代码
- 用红色背景高亮显示错误行
- 显示行号便于参考

### 调用栈
- 可折叠的调用栈显示
- 显示每个帧的函数名、文件路径、行号和列号
- 调暗外部库帧（node_modules）

### 工具栏
- **复制按钮**：将错误详情复制到剪贴板
- **文档**：链接到相关文档
- **全屏**：切换全屏模式

### DevIndicator
- 左下角的红色浮动指示器
- 显示 Next.js logo 和错误数量
- 点击切换错误覆盖层可见性

### 反馈
- "这个有帮助吗？"反馈区域
- 用于错误报告的点赞/点踩按钮

## 样式

组件使用 CSS 变量进行主题设置。你可以通过在 CSS 中覆盖这些变量来自定义外观：

```css
:root {
  --color-red-100: #fee2e2;
  --color-red-200: #fecaca;
  --color-red-700: #b91c1c;
  /* ... 更多变量 */
}
```

## 注意事项

- 错误覆盖层使用 `position: fixed` 和高 z-index（2147483647）以确保始终可见
- 错误累积在全局数组中，直到显式清除
- `DevIndicator` 组件在错误存在时始终可见
- 覆盖层通过 React Portal 渲染以避免 z-index 冲突

## 许可证

MIT