'use client';

import { useState } from 'react';

interface CodePlaygroundProps {
  initialCode?: string;
  title?: string;
}

export default function CodePlayground({ initialCode = '', title = 'JavaScript Playground' }: CodePlaygroundProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const runCode = () => {
    setIsRunning(true);
    setOutput([]);
    
    // Create a custom console that captures output
    const logs: string[] = [];
    const customConsole = {
      log: (...args: any[]) => {
        const message = args.map(arg => {
          if (typeof arg === 'object') {
            try {
              return JSON.stringify(arg, null, 2);
            } catch (e) {
              return String(arg);
            }
          }
          return String(arg);
        }).join(' ');
        logs.push(message);
      },
      error: (...args: any[]) => {
        const message = '❌ ' + args.map(arg => String(arg)).join(' ');
        logs.push(message);
      },
      warn: (...args: any[]) => {
        const message = '⚠️ ' + args.map(arg => String(arg)).join(' ');
        logs.push(message);
      },
      info: (...args: any[]) => {
        const message = 'ℹ️ ' + args.map(arg => String(arg)).join(' ');
        logs.push(message);
      }
    };

    try {
      // Create a function with the code
      const func = new Function('console', code);
      
      // Execute the code with custom console
      func(customConsole);
      
      if (logs.length === 0) {
        logs.push('Code executed successfully (no output)');
      }
    } catch (error: any) {
      logs.push(`❌ Error: ${error.message}`);
    }
    
    setOutput(logs);
    setIsRunning(false);
  };

  const clearOutput = () => {
    setOutput([]);
  };

  const resetCode = () => {
    setCode(initialCode);
    setOutput([]);
  };

  return (
    <div className="code-playground" style={{
      border: '1px solid var(--theme-mint, #ddd)',
      borderRadius: '0.5rem',
      overflow: 'hidden',
      marginTop: '1rem'
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--theme-dark, #345635)',
        color: 'white',
        padding: '0.75rem 1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h4 style={{ margin: 0, fontSize: '0.9rem', fontWeight: '600' }}>
          {title}
        </h4>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={runCode}
            disabled={isRunning}
            className="btn btn-sm"
            style={{
              backgroundColor: 'var(--theme-accent, #6B8F71)',
              color: 'white',
              border: 'none',
              padding: '0.4rem 0.8rem',
              borderRadius: '0.25rem',
              cursor: isRunning ? 'not-allowed' : 'pointer',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem'
            }}
          >
            ▶️ {isRunning ? 'Running...' : 'Run'}
          </button>
          <button
            onClick={clearOutput}
            className="btn btn-sm"
            style={{
              backgroundColor: 'transparent',
              color: 'white',
              border: '1px solid white',
              padding: '0.4rem 0.8rem',
              borderRadius: '0.25rem',
              cursor: 'pointer',
              fontSize: '0.85rem'
            }}
          >
            🗑️ Clear
          </button>
          <button
            onClick={resetCode}
            className="btn btn-sm"
            style={{
              backgroundColor: 'transparent',
              color: 'white',
              border: '1px solid white',
              padding: '0.4rem 0.8rem',
              borderRadius: '0.25rem',
              cursor: 'pointer',
              fontSize: '0.85rem'
            }}
          >
            ↺ Reset
          </button>
        </div>
      </div>

      {/* Code Editor */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: 0
      }}>
        <div>
          <div style={{
            backgroundColor: 'var(--theme-sage, #6B8F71)',
            color: 'white',
            padding: '0.5rem 1rem',
            fontSize: '0.85rem',
            fontWeight: '600'
          }}>
            Code Editor
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            style={{
              width: '100%',
              minHeight: '300px',
              padding: '1rem',
              fontFamily: 'Consolas, Monaco, "Courier New", monospace',
              fontSize: '0.9rem',
              lineHeight: '1.5',
              border: 'none',
              backgroundColor: 'var(--theme-cream, #f5f5f5)',
              color: 'var(--theme-darkest, #0D2B1D)',
              resize: 'vertical',
              outline: 'none'
            }}
            placeholder="Write your JavaScript code here..."
          />
        </div>

        {/* Console Output */}
        <div style={{
          borderTop: '1px solid var(--theme-mint, #ddd)'
        }}>
          <div style={{
            backgroundColor: 'var(--theme-darkest, #0D2B1D)',
            color: 'white',
            padding: '0.5rem 1rem',
            fontSize: '0.85rem',
            fontWeight: '600',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span>Console Output</span>
            {output.length > 0 && (
              <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>
                {output.length} {output.length === 1 ? 'line' : 'lines'}
              </span>
            )}
          </div>
          <div style={{
            minHeight: '150px',
            maxHeight: '300px',
            overflowY: 'auto',
            padding: '1rem',
            backgroundColor: '#1e1e1e',
            color: '#d4d4d4',
            fontFamily: 'Consolas, Monaco, "Courier New", monospace',
            fontSize: '0.85rem',
            lineHeight: '1.6'
          }}>
            {output.length === 0 ? (
              <div style={{ color: '#6c757d', fontStyle: 'italic' }}>
                Click "Run" to execute your code...
              </div>
            ) : (
              output.map((line, index) => (
                <div key={index} style={{
                  marginBottom: '0.5rem',
                  paddingBottom: '0.5rem',
                  borderBottom: index < output.length - 1 ? '1px solid #333' : 'none'
                }}>
                  <span style={{ color: '#6c757d', marginRight: '0.5rem' }}>
                    [{index + 1}]
                  </span>
                  <span style={{
                    color: line.startsWith('❌') ? '#ff6b6b' :
                           line.startsWith('⚠️') ? '#ffd93d' :
                           line.startsWith('ℹ️') ? '#6bcfff' :
                           '#4ade80'
                  }}>
                    {line}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

