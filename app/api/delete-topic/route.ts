import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const { slug } = await request.json();

    if (!slug) {
      return NextResponse.json(
        { error: 'Slug is required' },
        { status: 400 }
      );
    }

    // Create the directory path
    const topicDir = path.join(process.cwd(), 'app', slug);

    // Check if directory exists
    if (!fs.existsSync(topicDir)) {
      return NextResponse.json(
        { error: 'Topic directory not found' },
        { status: 404 }
      );
    }

    // Delete the directory and its contents
    fs.rmSync(topicDir, { recursive: true, force: true });

    return NextResponse.json({
      success: true,
      message: 'Topic deleted successfully',
    });
  } catch (error: any) {
    console.error('Error deleting topic:', error);
    return NextResponse.json(
      { error: 'Failed to delete topic: ' + error.message },
      { status: 500 }
    );
  }
}

