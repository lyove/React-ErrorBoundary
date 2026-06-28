import { useState } from 'react';
import type { StackFrame } from '../types/types';

interface CallStackProps {
  frames: StackFrame[];
}

function CallStack({ frames }: CallStackProps) {
  const [isIgnoreListOpen, setIsIgnoreListOpen] = useState(false);

  const ignoredFramesTally = frames.reduce((tally, frame) => {
    if (!frame.file) return tally;
    return tally + (frame.file.includes('node_modules') || frame.file.includes('react-dom') ? 1 : 0);
  }, 0);

  const userFrames = frames.filter((frame) => {
    if (!frame.file) return false;
    return !frame.file.includes('node_modules') && !frame.file.includes('react-dom');
  });

  const displayFrames = isIgnoreListOpen ? frames : userFrames;

  const onToggleIgnoreList = () => {
    setIsIgnoreListOpen(!isIgnoreListOpen);
  };

  return (
    <div className="nextjs__container_errors_call_stack">
      <div className="nextjs__container_errors_call_stack_header">
        <span className="nextjs__container_errors_call_stack_title">
          Call Stack
          <span className="nextjs__container_errors_call_stack_count">{displayFrames.length}</span>
        </span>
        {ignoredFramesTally > 0 && (
          <button
            className="nextjs__container_errors_call_stack_toggle_button"
            onClick={onToggleIgnoreList}
          >
            {isIgnoreListOpen ? 'Hide' : 'Show'} {ignoredFramesTally} ignore-listed frame(s)
          </button>
        )}
      </div>
      <div className="nextjs__container_errors_call_stack_list">
        {displayFrames.map((frame, frameIndex) => {
          const isIgnored = frame.file && (frame.file.includes('node_modules') || frame.file.includes('react-dom'));
          const displayFileName = frame.file?.split('/').pop() || 'unknown';

          return (
            <div
              key={frameIndex}
              className={`nextjs__container_errors_call_stack_frame ${isIgnored ? 'nextjs__container_errors_call_stack_frame_ignored' : ''}`}
            >
              <div className="nextjs__container_errors_call_stack_frame_function">
                {frame.methodName || 'anonymous'}
              </div>
              <div className="nextjs__container_errors_call_stack_frame_location">
                {displayFileName}
                {frame.lineNumber && (
                  <span className="nextjs__container_errors_call_stack_frame_position">
                    ({frame.lineNumber}:{frame.column})
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CallStack;
