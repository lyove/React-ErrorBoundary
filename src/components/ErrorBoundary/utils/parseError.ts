import type { StackFrame, ParsedError } from '../types/types';

const STACK_FRAME_REGEX = /at\s+(.+?)\s+\((.+?):(\d+):(\d+)\)/g;
const STACK_FRAME_REGEX_NO_PARENS = /at\s+(.+?):(\d+):(\d+)/g;

export function parseErrorStack(stack: string): StackFrame[] {
  const frames: StackFrame[] = [];
  let match;

  STACK_FRAME_REGEX.lastIndex = 0;
  while ((match = STACK_FRAME_REGEX.exec(stack)) !== null) {
    frames.push({
      methodName: match[1],
      file: match[2],
      lineNumber: parseInt(match[3], 10),
      column: parseInt(match[4], 10),
    });
  }

  if (frames.length === 0) {
    STACK_FRAME_REGEX_NO_PARENS.lastIndex = 0;
    while ((match = STACK_FRAME_REGEX_NO_PARENS.exec(stack)) !== null) {
      frames.push({
        methodName: null,
        file: match[1],
        lineNumber: parseInt(match[2], 10),
        column: parseInt(match[3], 10),
      });
    }
  }

  return frames;
}

export function parseError(error: Error): ParsedError {
  const frames = parseErrorStack(error.stack || '');
  const firstFrame = frames[0];

  return {
    message: error.message,
    stack: error.stack || '',
    frames,
    errorLine: firstFrame?.lineNumber ?? undefined,
    fileName: firstFrame?.file ?? undefined,
  };
}