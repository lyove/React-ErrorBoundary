import type { StackFrame } from '../types/types';

interface CodeFrameProps {
  fileName?: string | null;
  errorLine?: number | null;
  frames: StackFrame[];
}

function CodeFrame({ fileName, errorLine, frames }: CodeFrameProps) {
  const firstFrame = frames[0];
  
  if (!firstFrame || !firstFrame.file || !firstFrame.lineNumber) {
    return null;
  }

  const displayFileName = fileName?.split('/').pop() || firstFrame.file.split('/').pop();
  const lineNum = errorLine || firstFrame.lineNumber;

  return (
    <div className="nextjs__container_errors_code_frame">
      <div className="nextjs__container_errors_code_frame_header">
        <div className="nextjs__container_errors_code_frame_file_info">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M1 2.75C1 2.33579 1.33579 2 1.75 2H5.25C5.66421 2 6 2.33579 6 2.75V11.25C6 11.6642 5.66421 12 5.25 12H1.75C1.33579 12 1 11.6642 1 11.25V2.75ZM12.75 2C13.1642 2 13.5 2.33579 13.5 2.75V7.25C13.5 7.66421 13.1642 8 12.75 8H8.75C8.33579 8 8 7.66421 8 7.25V2.75C8 2.33579 8.33579 2 8.75 2H12.75Z"
              fill="currentColor"
            />
          </svg>
          <span className="nextjs__container_errors_code_frame_file_path">
            {displayFileName}
          </span>
          <span className="nextjs__container_errors_code_frame_position">
            @ {lineNum}:{firstFrame.column}
          </span>
        </div>
        <button className="nextjs__container_errors_code_frame_copy_button">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M2 3C2 2.44772 2.44772 2 3 2H7C7.55228 2 8 2.44772 8 3V7C8 7.55228 7.55228 8 7 8H3C2.44772 8 2 7.55228 2 7V3ZM3 3V7H7V3H3ZM9 2C9.55228 2 10 2.44772 10 3V7C10 7.55228 9.55228 8 9 8H5C4.44772 8 4 7.55228 4 7V3C4 2.44772 4.44772 2 5 2H9ZM5 3V7H9V3H5ZM10.5 5C10.5 4.17157 11.1716 3.5 12 3.5C12.8284 3.5 13.5 4.17157 13.5 5V11C13.5 11.8284 12.8284 12.5 12 12.5C11.1716 12.5 10.5 11.8284 10.5 11V5ZM12 4C11.7239 4 11.5 4.22386 11.5 4.5V11C11.5 11.2761 11.7239 11.5 12 11.5C12.2761 11.5 12.5 11.2761 12.5 11V4.5C12.5 4.22386 12.2761 4 12 4Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>
      <div className="nextjs__container_errors_code_frame_body">
        <div className="nextjs__container_errors_code_frame_line_numbers">
          {Array.from({ length: 5 }, (_, i) => {
            const line = lineNum - 2 + i;
            return (
              <div key={line} className="nextjs__container_errors_code_frame_line_number">
                {line}
              </div>
            );
          })}
        </div>
        <div className="nextjs__container_errors_code_frame_code">
          {Array.from({ length: 5 }, (_, i) => {
            const line = lineNum - 2 + i;
            const isErrorLine = line === lineNum;
            return (
              <div
                key={line}
                className={`nextjs__container_errors_code_frame_line ${isErrorLine ? 'nextjs__container_errors_code_frame_line_error' : ''}`}
              >
                <span>{isErrorLine ? `const [supabase] = useState(() => createPagesBrowserClient());` : ''}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CodeFrame;
