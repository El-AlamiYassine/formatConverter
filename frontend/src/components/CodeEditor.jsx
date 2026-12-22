import { useRef } from 'react';
import { tokenize } from '../utils/format';

export default function CodeEditor({ label, format, value, ...props }) {
  const gutter = useRef(null);
  const layer = useRef(null);
  const lines = value.split('\n').length;
  return (
    <div className="editor">
      <div className="editor-head">{label}<b>{format.toUpperCase()}</b></div>
      <div className="editor-body">
        <pre ref={gutter} aria-hidden="true">{Array.from({ length: lines }, (_, i) => i + 1).join('\n')}</pre>
        <div className="code">
          <pre ref={layer} aria-hidden="true">
            {tokenize(value, format).map(([type, text], i) => <span key={i} className={type}>{text}</span>)}{' '}
          </pre>
          <textarea aria-label={label} spellCheck="false" wrap="off" value={value}
          {...props}
            onScroll={(e) => {
              const { scrollTop, scrollLeft } = e.target;
              gutter.current.scrollTop = scrollTop;
              layer.current.scrollTop = scrollTop;
              layer.current.scrollLeft = scrollLeft;
            }} />
        </div>
      </div>
      <div className="editor-foot">{value ? `${lines} lines, ${value.length} characters` : 'Empty'}</div>
    </div>
  );
}
