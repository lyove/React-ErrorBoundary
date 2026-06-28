import { useRef } from 'react';

interface BrokenComponentProps {
  id: number;
  triggerKey: number;
}

const errorMessages = [
  'Database connection failed: host is required',
  'API key is missing: Please provide a valid API key',
  'Authentication failed: Invalid credentials provided',
  'Configuration error: supabaseKey are required!',
  'Maximum retry attempts exceeded: Service unavailable',
];

function BrokenComponent({ id, triggerKey }: BrokenComponentProps) {
  // 使用 -1 作为初始值，这样第一次 triggerKey > 0 时会检测到变化
  const prevTriggerKeyRef = useRef(-1);
  
  // 只在 triggerKey 变化且大于 0 时触发错误
  if (triggerKey !== prevTriggerKeyRef.current && triggerKey > 0) {
    prevTriggerKeyRef.current = triggerKey;
    throw new Error(errorMessages[id - 1] || `Error from component ${id}`);
  }

  return (
    <div className="test-component">
      <h3>Component #{id}</h3>
      <p className="test-component__description">Waiting for trigger...</p>
    </div>
  );
}

export default BrokenComponent;