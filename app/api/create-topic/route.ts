import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const { slug, title, description, definition, codeExample } = await request.json();

    // Validate inputs
    if (!slug || !title || !description) {
      return NextResponse.json(
        { error: 'Slug, title, and description are required' },
        { status: 400 }
      );
    }

    // Create the directory path
    const topicDir = path.join(process.cwd(), 'app', slug);

    // Check if directory already exists
    if (fs.existsSync(topicDir)) {
      return NextResponse.json(
        { error: 'A topic with this slug already exists' },
        { status: 409 }
      );
    }

    // Create the directory
    fs.mkdirSync(topicDir, { recursive: true });

    // Generate the page.tsx content
    const pageContent = `import CodePlayground from '../components/CodePlayground';

export default function ${slug.split('-').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join('')}() {
  return (
    <div>
      <h1>${title}</h1>
      
      <div className="mt-4">
        <h2>What is ${title}?</h2>
        <p>
          ${description}
        </p>
${definition ? `
        <div className="mt-4">
          <h3>Detailed Definition</h3>
          <p className="text-muted">
            ${definition}
          </p>
        </div>
` : ''}${codeExample ? `
        <CodePlayground 
          title="Try ${title}"
          initialCode={\`${codeExample}\`}
        />
` : ''}
        <div className="card mt-4">
          <div className="card-header">
            <h3>Example</h3>
          </div>
          <div className="card-body">
            <pre className="code-block">
{\`// Add more examples here\`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
`;

    // Write the page.tsx file
    const pagePath = path.join(topicDir, 'page.tsx');
    fs.writeFileSync(pagePath, pageContent, 'utf-8');

    return NextResponse.json({
      success: true,
      message: 'Topic created successfully',
      path: `/${slug}`,
    });
  } catch (error: any) {
    console.error('Error creating topic:', error);
    return NextResponse.json(
      { error: 'Failed to create topic: ' + error.message },
      { status: 500 }
    );
  }
}

