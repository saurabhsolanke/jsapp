'use client';

import { useState, useEffect } from 'react';

export default function Compiler() {
  const [code, setCode] = useState('');
  const [output, setOutput] = useState<Array<{ type: 'log' | 'error' | 'warn' | 'info', message: string, timestamp: string }>>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [editorHeight, setEditorHeight] = useState(400);

  // Load saved code from localStorage
  useEffect(() => {
    const savedCode = localStorage.getItem('compilerCode');
    if (savedCode) {
      setCode(savedCode);
    } else {
      setCode(`// JavaScript Global Compiler
// Write your code here and click Run

console.log('Hello, World! 🚀');

// Example: Variables
const name = 'JavaScript';
const version = 'ES2024';
console.log(\`Welcome to \${name} \${version}\`);

// Example: Functions
function greet(person) {
  return \`Hello, \${person}!\`;
}

console.log(greet('Developer'));

// Example: Arrays
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log('Doubled:', doubled);

// Try your own code below:
`);
    }
  }, []);

  // Auto-save code to localStorage
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      localStorage.setItem('compilerCode', code);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [code]);

  const runCode = () => {
    setIsRunning(true);
    setOutput([]);

    // Create custom console
    const logs: Array<{ type: 'log' | 'error' | 'warn' | 'info', message: string, timestamp: string }> = [];
    
    const customConsole = {
      log: (...args: any[]) => {
        const message = args.map(arg => {
          if (typeof arg === 'object' && arg !== null) {
            try {
              return JSON.stringify(arg, null, 2);
            } catch (e) {
              return String(arg);
            }
          }
          return String(arg);
        }).join(' ');
        logs.push({ 
          type: 'log', 
          message, 
          timestamp: new Date().toLocaleTimeString() 
        });
      },
      error: (...args: any[]) => {
        const message = args.map(arg => String(arg)).join(' ');
        logs.push({ 
          type: 'error', 
          message, 
          timestamp: new Date().toLocaleTimeString() 
        });
      },
      warn: (...args: any[]) => {
        const message = args.map(arg => String(arg)).join(' ');
        logs.push({ 
          type: 'warn', 
          message, 
          timestamp: new Date().toLocaleTimeString() 
        });
      },
      info: (...args: any[]) => {
        const message = args.map(arg => String(arg)).join(' ');
        logs.push({ 
          type: 'info', 
          message, 
          timestamp: new Date().toLocaleTimeString() 
        });
      }
    };

    try {
      // Create and execute function
      const func = new Function('console', code);
      func(customConsole);

      if (logs.length === 0) {
        logs.push({ 
          type: 'info', 
          message: '✓ Code executed successfully (no output)', 
          timestamp: new Date().toLocaleTimeString() 
        });
      }
    } catch (error: any) {
      logs.push({ 
        type: 'error', 
        message: `${error.name}: ${error.message}`, 
        timestamp: new Date().toLocaleTimeString() 
      });
    }

    setOutput(logs);
    setIsRunning(false);
  };

  const clearOutput = () => {
    setOutput([]);
  };

  const clearCode = () => {
    if (confirm('Are you sure you want to clear all code?')) {
      setCode('');
      setOutput([]);
      localStorage.removeItem('compilerCode');
    }
  };

  const resetToExample = () => {
    if (confirm('Reset to example code? Current code will be lost.')) {
      setCode(`// JavaScript Global Compiler
// Write your code here and click Run

console.log('Hello, World! 🚀');

// Example: Variables
const name = 'JavaScript';
const version = 'ES2024';
console.log(\`Welcome to \${name} \${version}\`);

// Example: Functions
function greet(person) {
  return \`Hello, \${person}!\`;
}

console.log(greet('Developer'));

// Example: Arrays
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log('Doubled:', doubled);

// Try your own code below:
`);
      setOutput([]);
    }
  };

  const downloadCode = () => {
    const blob = new Blob([code], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'my-code.js';
    link.click();
    URL.revokeObjectURL(url);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'error': return '❌';
      case 'warn': return '⚠️';
      case 'info': return 'ℹ️';
      default: return '▶️';
    }
  };

  const getColorClass = (type: string) => {
    switch (type) {
      case 'error': return 'text-danger';
      case 'warn': return 'text-warning';
      case 'info': return 'text-info';
      default: return 'text-success';
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1>JavaScript Compiler</h1>
          <p className="text-muted">Global JavaScript playground with live output</p>
        </div>
        <div className="flex gap-2">
          <button onClick={downloadCode} className="btn btn-secondary btn-sm">
            💾 Download
          </button>
          <button onClick={resetToExample} className="btn btn-secondary btn-sm">
            ↺ Reset
          </button>
          <button onClick={clearCode} className="btn btn-danger btn-sm">
            🗑️ Clear All
          </button>
        </div>
         {/* Quick Tips */}
      {/* <div className="card mt-4">
        <div className="card-header">
          <h3 className="m-0">💡 Quick Tips</h3>
        </div>
        <div className="card-body">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <h4 className="text-sm font-semibold mb-2">✅ Supported</h4>
              <ul className="text-sm text-muted space-y-1">
                <li>• All ES6+ features</li>
                <li>• Arrow functions</li>
                <li>• Async/await</li>
                <li>• Promises</li>
                <li>• Classes</li>
                <li>• Destructuring</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-2">📝 Console Methods</h4>
              <ul className="text-sm text-muted space-y-1">
                <li>• console.log()</li>
                <li>• console.error()</li>
                <li>• console.warn()</li>
                <li>• console.info()</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-2">⚠️ Limitations</h4>
              <ul className="text-sm text-muted space-y-1">
                <li>• No DOM access</li>
                <li>• No fetch/API calls</li>
                <li>• No setTimeout/setInterval</li>
                <li>• Pure JavaScript only</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-2">⌨️ Shortcuts</h4>
              <ul className="text-sm text-muted space-y-1">
                <li>• Cmd/Ctrl + S: Auto-save</li>
                <li>• Tab: Indent code</li>
                <li>• Code auto-saves</li>
                <li>• Persists in browser</li>
              </ul>
            </div>
          </div>
        </div>
      </div> */}
      </div>

      <div className="flex w-full gap-4">
        {/* Code Editor Panel */}
        <div className="card w-1/2">
          <div className="card-header flex justify-between items-center">
            <h3 className="m-0">Code Editor</h3>
            <div className="flex gap-2">
              <button
                onClick={runCode}
                disabled={isRunning}
                className="btn btn-primary btn-sm"
              >
                {isRunning ? '⏳ Running...' : '▶️ Run Code'}
              </button>
            </div>
          </div>
          <div className="card-body p-0">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="w-full p-4 border-0 resize-y outline-none font-mono text-sm leading-relaxed"
              style={{ height: `${editorHeight}px`, minHeight: '300px' }}
              placeholder="// Write your JavaScript code here..."
            />
          </div>
          <div className="card-footer text-sm text-muted">
            <div className="flex justify-between items-center">
              <span>💾 Auto-saved to localStorage</span>
              <span>{code.length} characters, {code.split('\n').length} lines</span>
            </div>
          </div>
        </div>

        {/* Console Output Panel */}
        <div className="card w-1/2">
          <div className="card-header flex justify-between items-center">
            <h3 className="m-0">Console Output</h3>
            <div className="flex gap-2">
              <button
                onClick={clearOutput}
                className="btn btn-secondary btn-sm"
                disabled={output.length === 0}
              >
                🗑️ Clear Console
              </button>
            </div>
          </div>
          <div className="card-body">
            <div 
              className="code-block overflow-y-auto"
              style={{ height: `${editorHeight}px`, minHeight: '300px' }}
            >
              {output.length === 0 ? (
                <div className="text-muted italic text-center py-8">
                  <div className="text-4xl mb-2">🖥️</div>
                  <p>Console is empty</p>
                  <p className="text-sm">Click "Run Code" to see output here</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {output.map((log, index) => (
                    <div 
                      key={index} 
                      className="border-b pb-2 last:border-b-0"
                    >
                      <div className="flex items-start gap-2">
                        <span className="text-muted text-xs mt-1">
                          {log.timestamp}
                        </span>
                        <span className="mt-1">{getIcon(log.type)}</span>
                        <div className="flex-1">
                          <pre className={`${getColorClass(log.type)} whitespace-pre-wrap wrap-break-word m-0`}>
                            {log.message}
                          </pre>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="card-footer text-sm text-muted">
            {output.length > 0 && (
              <div className="flex justify-between items-center">
                <span>{output.length} {output.length === 1 ? 'message' : 'messages'}</span>
                <span>
                  {output.filter(l => l.type === 'error').length} errors, 
                  {' '}{output.filter(l => l.type === 'warn').length} warnings
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

     
    </div>
  );
}

