'use client';

import { useState } from 'react';
import { Play, Trash2, RotateCcw } from 'lucide-react';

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
      const func = new Function('console', code);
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
    <div className="rounded-xl border bg-card text-card-foreground shadow mt-6 mb-8 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-4 py-3 bg-muted/40">
        <h4 className="text-sm font-semibold">{title}</h4>
        <div className="flex gap-2">
          <button
            onClick={runCode}
            disabled={isRunning}
            className="inline-flex items-center justify-center rounded-md text-xs font-medium bg-primary text-primary-foreground shadow hover:bg-primary/90 h-8 px-3 gap-1.5 disabled:opacity-50 transition-colors"
          >
            <Play className="h-3.5 w-3.5" /> {isRunning ? 'Running...' : 'Run'}
          </button>
          <button
            onClick={clearOutput}
            className="inline-flex items-center justify-center rounded-md text-xs font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 px-3 gap-1.5 transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear
          </button>
          <button
            onClick={resetCode}
            className="inline-flex items-center justify-center rounded-md text-xs font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 px-3 gap-1.5 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 divide-y">
        {/* Code Editor */}
        <div className="flex flex-col">
          <div className="bg-muted/40 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b border-border/50">
            Code Editor
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            className="w-full min-h-[300px] p-4 font-mono text-sm bg-background text-foreground resize-y rounded-none outline-none border-0 ring-0 focus-visible:ring-0"
            placeholder="Write your JavaScript code here..."
          />
        </div>

        {/* Console Output */}
        <div className="flex flex-col">
          <div className="bg-muted/40 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground flex justify-between items-center">
            <span>Console Output</span>
            {output.length > 0 && (
              <span className="opacity-70 text-[10px]">
                {output.length} {output.length === 1 ? 'line' : 'lines'}
              </span>
            )}
          </div>
          <div className="min-h-[150px] max-h-[300px] overflow-y-auto p-4 bg-[#0a0a0a] text-zinc-300 font-mono text-[13px] leading-relaxed border-t border-[#222]">
            {output.length === 0 ? (
              <div className="text-zinc-500 italic">
                Click "Run" to execute your code...
              </div>
            ) : (
              output.map((line, index) => (
                <div key={index} className={`pb-1.5 mb-1.5 ${index < output.length - 1 ? 'border-b border-zinc-800/50' : ''}`}>
                  <span className="text-zinc-600 mr-3">[{index + 1}]</span>
                  <span className={
                    line.startsWith('❌') ? 'text-red-400' :
                    line.startsWith('⚠️') ? 'text-yellow-400' :
                    line.startsWith('ℹ️') ? 'text-sky-400' :
                    'text-emerald-400'
                  }>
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
