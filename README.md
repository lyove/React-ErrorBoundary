[中文](./README-zh-CN.md)

# ErrorBoundary Component

A React error boundary component that replicates the Next.js error overlay style and interaction, providing a professional error handling experience for React applications.

![Error Boundary Demo](https://raw.githubusercontent.com/lyove/React-ErrorBoundary/master/ScreenShot.png)

## Features

- **Visual Consistency**: Pixel-perfect replication of Next.js error overlay design
- **Error Pagination**: Supports multiple errors with prev/next navigation
- **Global Error Management**: Centralized error collection and state management
- **Portal Rendering**: Renders error overlay outside the main component tree for proper z-index layering
- **Developer-Friendly**: Includes DevIndicator for quick error visibility and toggle control
- **Rich Error Display**: Shows error message, code frame, and call stack information
- **Interactive Controls**: Copy error, fullscreen toggle, and documentation links

## Installation

The ErrorBoundary component is located at `src/components/ErrorBoundary/` and includes:

```
ErrorBoundary/
├── index.tsx                    # Main entry point with ErrorBoundary class and GlobalErrorOverlay
├── index.css                    # Component styles
├── components/
│   ├── ErrorOverlay.tsx        # Main overlay container
│   ├── ErrorOverlayNav.tsx     # Navigation with prev/next buttons
│   ├── ErrorMessage.tsx        # Error message display
│   ├── CodeFrame.tsx           # Code frame with syntax highlighting
│   ├── CallStack.tsx           # Call stack display
│   ├── DevIndicator.tsx        # Red floating indicator with error count
│   ├── Dialog.tsx              # Dialog wrapper component
│   ├── DropdownMenu.tsx        # Dropdown menu for actions
│   ├── ErrorTypeLabel.tsx     # Error type label component
│   └── ErrorOverlayToolbar.tsx # Toolbar with copy, docs, fullscreen buttons
├── types/
│   └── types.ts                # TypeScript type definitions
└── utils/
    └── parseError.ts           # Error parsing utilities
```

## Usage

### 1. Setup HTML Container

Add an overlay root element to your HTML (e.g., in `index.html` or dynamically create it):

```html
<div id="error-overlay-root"></div>
```

### 2. Import Styles

Import the ErrorBoundary styles in your main entry file:

```tsx
import './components/ErrorBoundary/index.css';
```

### 3. Wrap Your Application

Wrap your application with the `ErrorBoundary` component:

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

### 4. Manual Error Addition (Optional)

You can manually add errors to the global error collection:

```tsx
import { addGlobalError, clearGlobalErrors } from './components/ErrorBoundary';
import { parseError } from './components/ErrorBoundary/utils/parseError';

function triggerErrors() {
  // Clear existing errors
  clearGlobalErrors();

  // Add new errors
  const error = new Error('Database connection failed');
  const parsedError = parseError(error);
  
  // Optionally customize the parsed error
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

### Components

#### `<ErrorBoundary>`

A React class component that catches JavaScript errors anywhere in its child component tree.

**Props:**
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| children | ReactNode | Yes | Child components to wrap |

**Behavior:**
- Catches errors during rendering, in lifecycle methods, and in constructors of child components
- Logs errors to console
- Adds caught errors to the global error collection
- Remounts children after error to allow recovery

#### `<GlobalErrorOverlay>`

A functional component that renders the error overlay using React Portal.

**Features:**
- Renders at the top of the DOM tree for proper z-index layering
- Displays current error with pagination support
- Shows/hides overlay based on global state

### Functions

#### `addGlobalError(error: ParsedError): void`

Adds a new error to the global error collection. Duplicates (by message) are ignored.

```tsx
import { addGlobalError } from './components/ErrorBoundary';
import { parseError } from './components/ErrorBoundary/utils/parseError';

const error = new Error('Something went wrong');
addGlobalError(parseError(error));
```

#### `clearGlobalErrors(): void`

Clears all errors from the global collection and hides the overlay.

```tsx
import { clearGlobalErrors } from './components/ErrorBoundary';

clearGlobalErrors();
```

#### `getGlobalErrors(): ParsedError[]`

Returns the current array of collected errors.

```tsx
import { getGlobalErrors } from './components/ErrorBoundary';

const errors = getGlobalErrors();
console.log(`Total errors: ${errors.length}`);
```

#### `getGlobalCurrentIndex(): number`

Returns the current error index being displayed.

```tsx
import { getGlobalCurrentIndex } from './components/ErrorBoundary';

const currentIndex = getGlobalCurrentIndex();
```

#### `setGlobalCurrentIndex(index: number): void`

Sets the current error index for navigation.

```tsx
import { setGlobalCurrentIndex } from './components/ErrorBoundary';

// Navigate to the next error
setGlobalCurrentIndex(currentIndex + 1);
```

#### `setGlobalShowOverlay(show: boolean): void`

Shows or hides the error overlay.

```tsx
import { setGlobalShowOverlay } from './components/ErrorBoundary';

// Hide the overlay
setGlobalShowOverlay(false);
```

### Types

#### `ParsedError`

```tsx
interface ParsedError {
  message: string;        // Error message
  stack: string;          // Full stack trace
  frames: StackFrame[];    // Parsed stack frames
  codeFrame?: string;      // Optional code snippet
  errorLine?: number;      // Line number where error occurred
  fileName?: string;       // File where error occurred
}
```

#### `StackFrame`

```tsx
interface StackFrame {
  file: string | null;        // File path
  methodName: string | null;  // Function/method name
  lineNumber: number | null;  // Line number
  column: number | null;      // Column number
}
```

## Error Overlay Features

### Navigation
- **Prev/Next Buttons**: Navigate between multiple errors in the top-left corner
- **Error Counter**: Shows current error index and total count (e.g., "1/3")

### Code Frame
- Displays the source code around the error line
- Highlights the error line with a red background
- Shows line numbers for easy reference

### Call Stack
- Collapsible call stack display
- Shows function name, file path, line, and column for each frame
- Dims external library frames (node_modules)

### Toolbar
- **Copy Button**: Copy error details to clipboard
- **Documentation**: Link to relevant documentation
- **Fullscreen**: Toggle fullscreen mode

### DevIndicator
- Red floating indicator in the bottom-left corner
- Shows the Next.js logo with error count
- Click to toggle error overlay visibility

### Feedback
- "Was this helpful?" feedback area
- Like/Dislike buttons for error reporting

## Styling

The component uses CSS variables for theming. You can customize the appearance by overriding these variables in your CSS:

```css
:root {
  --color-red-100: #fee2e2;
  --color-red-200: #fecaca;
  --color-red-700: #b91c1c;
  /* ... more variables */
}
```

## Notes

- The error overlay uses `position: fixed` with a high z-index (2147483647) to ensure it's always visible
- Errors are accumulated in a global array and persist until explicitly cleared
- The `DevIndicator` component is always visible when errors exist
- The overlay is rendered via React Portal to avoid z-index conflicts

## License

MIT