import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const appDir = path.join(process.cwd(), 'app');
    
    // Get all directories in app folder
    const entries = fs.readdirSync(appDir, { withFileTypes: true });
    
    // Filter to only custom topic directories (those with page.tsx and not built-in)
    const builtInPages = [
      'api',
      'components',
      'call-stack',
      'hoisting',
      'scope',
      'lexical-environment',
      'temporal-dead-zone',
      'block-scoping',
      'closures',
      'callback-functions',
      'virtual-dom',
      'real-dom',
      'promises',
      'polyfills',
      'events',
      'loops',
      'array-functions',
      'call-bind-apply',
      'prototypes',
      'array-methods',
      'async-events',
      'array-objects',
      'reverse-string',
      'unique-numbers',
      'topic-builder',
      'about'
    ];
    
    const customTopics = entries
      .filter(entry => {
        if (!entry.isDirectory()) return false;
        if (builtInPages.includes(entry.name)) return false;
        
        const pagePath = path.join(appDir, entry.name, 'page.tsx');
        return fs.existsSync(pagePath);
      })
      .map(entry => ({
        slug: entry.name,
        name: entry.name.split('-').map(word => 
          word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' '),
        path: `/${entry.name}`
      }));

    return NextResponse.json({ topics: customTopics });
  } catch (error: any) {
    console.error('Error listing topics:', error);
    return NextResponse.json(
      { error: 'Failed to list topics: ' + error.message },
      { status: 500 }
    );
  }
}

