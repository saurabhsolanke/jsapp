'use client';

import React, { useState, useEffect } from 'react';

interface Question {
  id: number;
  category: string;
  question: string;
  keyPoints: string[];
  notes?: string;
}

const CATEGORIES = [
  'All',
  'JS / TS Fundamentals',
  'Frontend (React)',
  'Backend (Node.js / APIs)',
  'Databases',
  'System Design',
  'Testing & DevOps',
  'Behavioral',
  'Checklist'
];

const QUESTIONS: Question[] = [
  // 1. JavaScript / TypeScript Fundamentals
  {
    id: 1,
    category: 'JS / TS Fundamentals',
    question: 'Explain closures with an example. Why do they matter in practice?',
    keyPoints: [
      'A function retains access to its lexical scope even after the outer function returns.',
      'Common practical use: private state, memoization, event handler factories.'
    ]
  },
  {
    id: 2,
    category: 'JS / TS Fundamentals',
    question: "What's the difference between == and ===? When would you deliberately use ==?",
    keyPoints: [
      '== coerces types before comparing; === does not.',
      'Rare deliberate use: checking x == null to catch both null and undefined.'
    ]
  },
  {
    id: 3,
    category: 'JS / TS Fundamentals',
    question: 'Explain the event loop: call stack, microtasks, macrotasks.',
    keyPoints: [
      'Synchronous code runs first, then microtasks (Promises, queueMicrotask), then macrotasks (setTimeout, I/O).',
      'Be ready to trace output order of a mixed Promise/setTimeout snippet.'
    ]
  },
  {
    id: 4,
    category: 'JS / TS Fundamentals',
    question: 'What are the benefits of TypeScript over plain JavaScript in a team setting?',
    keyPoints: [
      'Compile-time type safety, better autocomplete/refactoring, self-documenting interfaces.',
      'Catches errors before runtime — especially valuable as team/codebase size grows.'
    ]
  },
  {
    id: 5,
    category: 'JS / TS Fundamentals',
    question: 'Explain Promise.all vs Promise.allSettled vs Promise.race.',
    keyPoints: [
      'Promise.all fails fast on first rejection.',
      'Promise.allSettled waits for all and reports each outcome (status and value/reason).',
      'Promise.race resolves/rejects on the first settled promise.'
    ]
  },

  // 2. Frontend (React)
  {
    id: 6,
    category: 'Frontend (React)',
    question: 'What problem do React hooks solve compared to class components?',
    keyPoints: [
      'Reusable stateful logic without wrapper-hell (HOCs/render props).',
      'Simpler lifecycle management (combining related logic in one hook rather than split between componentDidMount/componentWillUnmount).',
      'Less boilerplate and easier to read.'
    ]
  },
  {
    id: 7,
    category: 'Frontend (React)',
    question: 'Explain the difference between useEffect and useLayoutEffect.',
    keyPoints: [
      'useEffect runs asynchronously after the paint step.',
      'useLayoutEffect runs synchronously before the browser paints — used when you need to measure or mutate the DOM before the user sees a flicker.'
    ]
  },
  {
    id: 8,
    category: 'Frontend (React)',
    question: "How does React's reconciliation (virtual DOM diffing) work at a high level?",
    keyPoints: [
      'React compares the new virtual DOM tree to the previous one using keys and element types.',
      'It then applies the minimal set of real DOM updates required.'
    ]
  },
  {
    id: 9,
    category: 'Frontend (React)',
    question: 'When would you reach for useMemo/useCallback, and when is it actually unnecessary?',
    keyPoints: [
      'Use them to avoid expensive recomputation or unnecessary re-renders of memoized children.',
      'Unnecessary for cheap computations — premature memoization adds complexity and allocation overhead without benefit.'
    ]
  },
  {
    id: 10,
    category: 'Frontend (React)',
    question: 'How do you manage global state in a mid-size React app — Context API vs Redux/Zustand?',
    keyPoints: [
      'Context API is fine for low-frequency updates (e.g., theme, auth).',
      'Dedicated state libraries (like Redux or Zustand) scale better for frequent updates and complex derived state, and avoid unnecessary re-renders across the tree.'
    ]
  },

  // 3. Backend (Node.js / APIs)
  {
    id: 11,
    category: 'Backend (Node.js / APIs)',
    question: 'How does Node.js handle concurrency despite being single-threaded?',
    keyPoints: [
      'Uses the event loop + non-blocking I/O operations delegated to the OS or libuv thread pool.',
      'CPU-heavy work should be offloaded (worker threads, job queues) because it blocks the single main thread.'
    ]
  },
  {
    id: 12,
    category: 'Backend (Node.js / APIs)',
    question: 'REST vs GraphQL — when would you pick one over the other?',
    keyPoints: [
      'REST is simpler, browser-cache-friendly, and ideal for well-defined, stable resources.',
      'GraphQL shines when clients need highly flexible queries and want to avoid over-fetching or under-fetching, though it introduces more complex caching and server logic.'
    ]
  },
  {
    id: 13,
    category: 'Backend (Node.js / APIs)',
    question: 'How do you design a rate limiter for a public API?',
    keyPoints: [
      'Mention token bucket, sliding window, or leaky bucket algorithms.',
      'State is stored in-memory (for single instances) or in Redis (for distributed systems).',
      'Communicate limits to clients via 429 status and headers like Retry-After, X-RateLimit-Limit, and X-RateLimit-Remaining.'
    ]
  },
  {
    id: 14,
    category: 'Backend (Node.js / APIs)',
    question: 'Walk through how you would structure error handling in an Express (or similar) API.',
    keyPoints: [
      'Centralized error-handling middleware.',
      'Consistent error response shape (e.g., { error: "Message", code: "ERROR_CODE" }).',
      'Distinguish operational errors (bad input, 404) from programmer errors (bugs).',
      'Proper logging (using Winston/Pino) without leaking stack traces to the client.'
    ]
  },
  {
    id: 15,
    category: 'Backend (Node.js / APIs)',
    question: 'How do you handle authentication vs authorization in a full-stack app?',
    keyPoints: [
      'Authentication confirms identity (e.g., JWT, sessions, OAuth).',
      'Authorization determines permissions (e.g., RBAC, scopes).',
      'Store tokens in httpOnly, secure, sameSite cookies to protect against XSS (versus localStorage). Use token expiry and refresh token strategy.'
    ]
  },

  // 4. Databases
  {
    id: 16,
    category: 'Databases',
    question: 'When would you choose SQL vs NoSQL for a new feature?',
    keyPoints: [
      'SQL is best for relational, structured, and transactional data needing strong consistency (ACID) and complex joins.',
      'NoSQL is best for flexible schemas, high write throughput, massive horizontal scaling, or denormalized read-heavy access patterns.'
    ]
  },
  {
    id: 17,
    category: 'Databases',
    question: 'Explain database indexing and its trade-offs.',
    keyPoints: [
      'Indexes speed up reads (lookups, sorts) by creating a quick lookup tree (B-Tree).',
      'Trade-offs: slows down writes (updates/inserts must update indexes) and consumes extra storage.',
      'Index columns that are frequently filtered, joined, or sorted on, not every column.'
    ]
  },
  {
    id: 18,
    category: 'Databases',
    question: 'What is a database transaction, and what do ACID properties mean?',
    keyPoints: [
      'Atomicity (all or nothing), Consistency (valid state transitions), Isolation (independent execution), Durability (persisted once committed).',
      'Example: Transferring funds between two accounts requires a transaction to ensure money is not lost if the process fails mid-way.'
    ]
  },
  {
    id: 19,
    category: 'Databases',
    question: 'How would you design a schema for a many-to-many relationship (e.g., users and roles)?',
    keyPoints: [
      'Use a join/junction table (e.g., user_roles) with foreign keys pointing to both entities (user_id, role_id).',
      'Store relationship-specific metadata (e.g., assigned_at, assigned_by) directly on the join table.'
    ]
  },
  {
    id: 20,
    category: 'Databases',
    question: "What's the N+1 query problem, and how do you avoid it?",
    keyPoints: [
      'Occurs when you fetch a list of items, then run a separate query for each item to fetch its relations inside a loop.',
      'Fix: Eager load relations (e.g., SQL Joins, prefetching), use batching (like DataLoader in GraphQL), or fetch with a single query using IN.'
    ]
  },

  // 5. System Design (Mid-Level Scope)
  {
    id: 21,
    category: 'System Design',
    question: 'Design a URL shortener. What are the key components?',
    keyPoints: [
      'Hashing/encoding strategy: Base62 encoding of a database auto-increment ID or MD5 hash.',
      'Datastore: Key-Value store (Redis) or NoSQL/SQL for fast lookups.',
      'Handling collisions: Pre-generating short keys or retrying on collision.',
      'Caching layer: Highly cached redirects using CDN/Redis.',
      'Redirect endpoint: 301 (permanent) or 302 (temporary) redirect, analytics middleware.'
    ]
  },
  {
    id: 22,
    category: 'System Design',
    question: "How would you scale a Node.js API that's suddenly getting 10x traffic?",
    keyPoints: [
      'Horizontal scaling: Run multiple instances of the Node app behind a load balancer (Nginx/AWS ALB).',
      'Caching: Introduce CDN (Cloudflare) for static assets/GET responses, Redis for API data.',
      'Database scaling: Add read replicas, connection pooling, and optimize slow queries/indexes.',
      'Queueing: Offload heavy tasks asynchronously using queues (BullMQ, RabbitMQ).'
    ]
  },
  {
    id: 23,
    category: 'System Design',
    question: 'How do you approach caching in a full-stack app — what layers exist?',
    keyPoints: [
      'Browser Cache: Cache-Control headers for static assets.',
      'CDN: Edge caching of static files and select API routes.',
      'Server Cache: Redis/Memcached for database queries, session tokens, or heavy calculations.',
      'Database Cache: Internal query planner caching.'
    ]
  },

  // 6. Testing & DevOps Basics
  {
    id: 24,
    category: 'Testing & DevOps',
    question: "What's your testing strategy across a full-stack app — unit, integration, E2E?",
    keyPoints: [
      'Unit tests: Fast, local, testing individual utilities, helper functions, and components (Jest, React Testing Library).',
      'Integration tests: Test interaction between components, router, databases, and APIs.',
      'E2E tests: Simulate real user flows in browsers (Playwright, Cypress) for critical paths.',
      'Balance: The testing pyramid — more unit tests, fewer high-fidelity E2E tests for speed and cost.'
    ]
  },
  {
    id: 25,
    category: 'Testing & DevOps',
    question: "Walk through a CI/CD pipeline you've set up or worked with.",
    keyPoints: [
      'Trigger: Code push or PR creation on Git repository.',
      'Build & Lint: Verify compilation (TypeScript check) and lint rules (ESLint).',
      'Test: Run automated unit and integration tests.',
      'Stage: Deploy build artifacts to a staging environment.',
      'Production Release: Deploy to production (with rollback strategy/blue-green deployments).'
    ]
  },

  // 7. Behavioral (Full-Stack Specific)
  {
    id: 26,
    category: 'Behavioral',
    question: 'Tell me about a time you had to work across the full stack to debug a production issue.',
    keyPoints: [
      'Formulate a STAR answer.',
      'Focus on diagnostic steps: logs, database monitoring, network inspection, and reproduction in local environment.',
      'Highlight communication with stakeholders and resolving the root cause.'
    ]
  },
  {
    id: 27,
    category: 'Behavioral',
    question: 'Describe a time you had to make a trade-off between shipping fast and writing clean/scalable code.',
    keyPoints: [
      'Formulate a STAR answer.',
      'Acknowledge business constraints vs technical debt.',
      'Explain how you documented the debt and planned post-launch refactoring to clean it up.'
    ]
  },
  {
    id: 28,
    category: 'Behavioral',
    question: 'How do you decide whether a feature belongs in the frontend or backend?',
    keyPoints: [
      'Frontend: User experience, accessibility, rendering speed, immediate validation, client state.',
      'Backend: Security, data consistency, heavy computation, sensitive credentials, global storage.',
      'Trade-offs: Bundle sizes, latency, network payload, processing costs.'
    ]
  },
  {
    id: 29,
    category: 'Behavioral',
    question: 'Tell me about a disagreement with a teammate over technical architecture — how was it resolved?',
    keyPoints: [
      'Formulate a STAR answer.',
      'Emphasize active listening, layout pros/cons objectively, testing/prototyping solutions, and aligning on team goals.'
    ]
  }
];

const CHECKLIST_ITEMS = [
  { id: 'chk_event_loop', text: 'Can I explain the event loop and trace async output on a whiteboard?' },
  { id: 'chk_many_to_many', text: 'Can I white-board a basic schema with a many-to-many relationship?' },
  { id: 'chk_star_stories', text: 'Do I have 2–3 STAR stories ready (a bug fix, a trade-off, a conflict)?' },
  { id: 'chk_caching_strategy', text: 'Can I explain a caching strategy end-to-end (browser → CDN → server → DB)?' },
  { id: 'chk_job_description', text: "Have I reviewed the specific tech stack listed in this company's job description?" }
];

export default function FullStackPrep() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});
  const [masteredQuestions, setMasteredQuestions] = useState<Record<number, boolean>>({});
  const [completedChecklist, setCompletedChecklist] = useState<Record<string, boolean>>({});

  // Load state from localStorage on mount
  useEffect(() => {
    const savedMastered = localStorage.getItem('fs_prep_mastered');
    const savedChecklist = localStorage.getItem('fs_prep_checklist');
    if (savedMastered) setMasteredQuestions(JSON.parse(savedMastered));
    if (savedChecklist) setCompletedChecklist(JSON.parse(savedChecklist));
  }, []);

  const toggleMastered = (id: number) => {
    const updated = { ...masteredQuestions, [id]: !masteredQuestions[id] };
    setMasteredQuestions(updated);
    localStorage.setItem('fs_prep_mastered', JSON.stringify(updated));
  };

  const toggleChecklist = (id: string) => {
    const updated = { ...completedChecklist, [id]: !completedChecklist[id] };
    setCompletedChecklist(updated);
    localStorage.setItem('fs_prep_checklist', JSON.stringify(updated));
  };

  const toggleReveal = (id: number) => {
    setRevealedAnswers(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAll = () => {
    const allRevealed: Record<number, boolean> = {};
    QUESTIONS.forEach(q => {
      allRevealed[q.id] = true;
    });
    setRevealedAnswers(allRevealed);
  };

  const hideAll = () => {
    setRevealedAnswers({});
  };

  // Calculations for progress
  const totalItems = QUESTIONS.length + CHECKLIST_ITEMS.length;
  const completedCount = 
    Object.values(masteredQuestions).filter(Boolean).length + 
    Object.values(completedChecklist).filter(Boolean).length;
  const progressPercent = totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0;

  // Filtered list
  const filteredQuestions = QUESTIONS.filter(q => {
    const matchesCategory = selectedCategory === 'All' || q.category === selectedCategory;
    const matchesSearch = 
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.keyPoints.some(kp => kp.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
            Full Stack Interview Prep Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Mid-Level Developer Interview Prep • JavaScript, React, Node.js, SQL/NoSQL & System Design
          </p>
        </div>
        <div className="bg-zinc-100 dark:bg-zinc-800/50 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 min-w-[200px]">
          <div className="flex justify-between items-center mb-1 text-xs font-semibold">
            <span>Overall Progress</span>
            <span>{completedCount} / {totalItems} ({progressPercent}%)</span>
          </div>
          <div className="w-full bg-zinc-200 dark:bg-zinc-700 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-600 dark:bg-indigo-500 h-full rounded-full transition-all duration-300 ease-out" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Controls & Search */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search questions and answers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex gap-2">
          <button 
            onClick={revealAll} 
            className="px-3 py-2 text-xs font-medium bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg transition"
          >
            👀 Reveal All
          </button>
          <button 
            onClick={hideAll} 
            className="px-3 py-2 text-xs font-medium bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg transition"
          >
            🙈 Hide All
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-zinc-200 dark:border-zinc-800 pb-4 mb-6">
        {CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3 py-1.5 text-xs rounded-full font-medium transition ${
              selectedCategory === category
                ? 'bg-indigo-600 text-white'
                : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Content Area */}
      {selectedCategory === 'Checklist' ? (
        <div className="card">
          <div className="card-header border-b border-zinc-200 dark:border-zinc-800 p-4">
            <h2 className="text-lg font-bold">Quick Self-Check Before the Interview</h2>
            <p className="text-xs text-muted-foreground mt-1">Make sure you can comfortably answer these topics before your interview</p>
          </div>
          <div className="card-body p-4 space-y-4">
            {CHECKLIST_ITEMS.map((item) => (
              <label 
                key={item.id} 
                className="flex items-start gap-3 p-3 rounded-lg border border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/20 cursor-pointer transition"
              >
                <input
                  type="checkbox"
                  checked={!!completedChecklist[item.id]}
                  onChange={() => toggleChecklist(item.id)}
                  className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-zinc-300 dark:border-zinc-700 mt-0.5"
                />
                <span className={`text-sm ${completedChecklist[item.id] ? 'line-through text-zinc-400' : 'text-zinc-800 dark:text-zinc-200'}`}>
                  {item.text}
                </span>
              </label>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.length === 0 ? (
            <div className="text-center py-12 text-zinc-500">
              No prep questions match your filters or search query.
            </div>
          ) : (
            filteredQuestions.map((q) => (
              <div 
                key={q.id} 
                className={`border rounded-xl transition ${
                  masteredQuestions[q.id]
                    ? 'border-emerald-500/30 bg-emerald-50/5 dark:bg-emerald-950/5'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4 p-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                        {q.category}
                      </span>
                      {masteredQuestions[q.id] && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
                          ✓ Mastered
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      {q.id}. {q.question}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleMastered(q.id)}
                      className={`p-1.5 rounded-lg border text-xs transition ${
                        masteredQuestions[q.id]
                          ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : 'border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500'
                      }`}
                      title={masteredQuestions[q.id] ? "Mark as uncompleted" : "Mark as completed/mastered"}
                    >
                      {masteredQuestions[q.id] ? '✓ Done' : 'Mark Done'}
                    </button>
                    <button
                      onClick={() => toggleReveal(q.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 transition"
                    >
                      {revealedAnswers[q.id] ? 'Hide Answer' : 'Show Answer'}
                    </button>
                  </div>
                </div>

                {/* Key Points / Answer Body */}
                {revealedAnswers[q.id] && (
                  <div className="border-t border-zinc-100 dark:border-zinc-800 p-4 bg-zinc-50/50 dark:bg-zinc-950/20 rounded-b-xl">
                    <h4 className="text-xs font-bold text-zinc-500 tracking-wider uppercase mb-2">Key Discussion Points:</h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                      {q.keyPoints.map((point, index) => (
                        <li key={index}>{point}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
