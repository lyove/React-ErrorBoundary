export interface StackFrame {
  file: string | null;
  methodName: string | null;
  lineNumber: number | null;
  column: number | null;
}

export interface ErrorInfo {
  componentStack: string;
}

export interface ParsedError {
  message: string;
  stack: string;
  frames: StackFrame[];
  codeFrame?: string;
  errorLine?: number;
  fileName?: string;
}

export interface ErrorState {
  errors: ParsedError[];
  currentIndex: number;
}