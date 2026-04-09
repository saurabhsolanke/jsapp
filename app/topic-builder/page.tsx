'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Topic {
  slug: string;
  name: string;
  path: string;
}

export default function TopicBuilder() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  // Form state
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [definition, setDefinition] = useState('');
  const [codeExample, setCodeExample] = useState('');

  // Load topics from API on mount
  useEffect(() => {
    loadTopics();
  }, []);

  const loadTopics = async () => {
    try {
      const response = await fetch('/api/list-topics');
      const data = await response.json();
      if (data.topics) {
        setTopics(data.topics);
      }
    } catch (error) {
      console.error('Error loading topics:', error);
    }
  };

  // Auto-generate slug from title
  useEffect(() => {
    if (title) {
      const generatedSlug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      setSlug(generatedSlug);
    }
  }, [title]);

  const resetForm = () => {
    setTitle('');
    setSlug('');
    setDescription('');
    setDefinition('');
    setCodeExample('');
    setIsCreating(false);
    setMessage(null);
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  };

  const handleSave = async () => {
    if (!title.trim() || !description.trim() || !slug.trim()) {
      showMessage('error', 'Please fill in Title, Slug, and Description');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/create-topic', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          slug,
          title,
          description,
          definition,
          codeExample,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        showMessage('success', `Topic created! Visit it at ${data.path}`);
        await loadTopics();
        resetForm();
      } else {
        showMessage('error', data.error || 'Failed to create topic');
      }
    } catch (error: any) {
      showMessage('error', 'Error creating topic: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (slug: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"? This will permanently delete the folder and file.`)) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/delete-topic', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ slug }),
      });

      const data = await response.json();

      if (response.ok) {
        showMessage('success', 'Topic deleted successfully');
        await loadTopics();
      } else {
        showMessage('error', data.error || 'Failed to delete topic');
      }
    } catch (error: any) {
      showMessage('error', 'Error deleting topic: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1>Topic Builder</h1>
          <p className="text-muted">Create custom topics as real pages in your app</p>
        </div>
        <button
          onClick={() => setIsCreating(!isCreating)}
          className="btn btn-primary"
          disabled={isLoading}
        >
          {isCreating ? '← Back to List' : '+ Create New Topic'}
        </button>
      </div>

      {message && (
        <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-danger'} mb-4`}>
          {message.text}
        </div>
      )}

      {isCreating ? (
        <div className="card">
          <div className="card-header">
            <h2>Create New Topic</h2>
            <p className="text-sm text-muted m-0">This will create a new folder and page.tsx file in your app directory</p>
          </div>
          <div className="card-body">
            <div className="form-group mb-4">
              <label className="form-label">
                Topic Title <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="form-input"
                placeholder="e.g., Array Destructuring"
                disabled={isLoading}
              />
            </div>

            <div className="form-group mb-4">
              <label className="form-label">
                URL Slug <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="form-input font-mono"
                placeholder="e.g., array-destructuring"
                disabled={isLoading}
              />
              <small className="text-muted">
                Folder will be created at: <code>app/{slug}/page.tsx</code>
              </small>
            </div>

            <div className="form-group mb-4">
              <label className="form-label">
                Short Description <span className="text-danger">*</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="form-input"
                rows={2}
                placeholder="Brief description of the topic..."
                disabled={isLoading}
              />
            </div>

            <div className="form-group mb-4">
              <label className="form-label">
                Detailed Definition
              </label>
              <textarea
                value={definition}
                onChange={(e) => setDefinition(e.target.value)}
                className="form-input"
                rows={4}
                placeholder="Detailed explanation, use cases, best practices..."
                disabled={isLoading}
              />
            </div>

            <div className="form-group mb-4">
              <label className="form-label">
                Code Example
              </label>
              <textarea
                value={codeExample}
                onChange={(e) => setCodeExample(e.target.value)}
                className="form-input font-mono"
                rows={8}
                placeholder="// Write your code example here&#10;const example = 'Hello World';&#10;console.log(example);"
                disabled={isLoading}
              />
            </div>

            <div className="flex gap-2 justify-end">
              <button 
                onClick={resetForm} 
                className="btn btn-secondary"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button 
                onClick={handleSave} 
                className="btn btn-primary"
                disabled={isLoading}
              >
                {isLoading ? 'Creating...' : '📁 Create Topic File'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {topics.length === 0 ? (
            <div className="card text-center py-8">
              <div className="card-body">
                <h3>No Custom Topics Yet</h3>
                <p className="text-muted mb-4">
                  Create your first custom topic as a real page in your app!
                </p>
                <button
                  onClick={() => setIsCreating(true)}
                  className="btn btn-primary"
                >
                  + Create Your First Topic
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="alert alert-info mb-4">
                <strong>📁 {topics.length}</strong> custom {topics.length === 1 ? 'topic' : 'topics'} created as real pages
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {topics.map((topic) => (
                  <div key={topic.slug} className="card">
                    <div className="card-header">
                      <h3 className="mb-1">{topic.name}</h3>
                      <code className="text-xs text-muted">{topic.path}</code>
                    </div>
                    <div className="card-body">
                      <div className="flex gap-2">
                        <Link 
                          href={topic.path}
                          className="btn btn-primary btn-sm flex-1"
                        >
                          👁️ View Page
                        </Link>
                        <button
                          onClick={() => handleDelete(topic.slug, topic.name)}
                          className="btn btn-danger btn-sm"
                          disabled={isLoading}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

