# Full Stack Engineer Interview Prep (Mid-Level)

Stack assumed: **JavaScript/TypeScript, React, Node.js, SQL + NoSQL, REST/GraphQL APIs.**

---

## 1. JavaScript / TypeScript Fundamentals

1. **Explain closures with an example. Why do they matter in practice?**
   - Key point: a function retains access to its lexical scope even after the outer function returns. Common practical use: private state, memoization, event handler factories.

2. **What's the difference between `==` and `===`? When would you deliberately use `==`?**
   - Key point: `==` coerces types before comparing; `===` does not. Rare deliberate use: checking `x == null` to catch both `null` and `undefined`.

3. **Explain the event loop: call stack, microtasks, macrotasks.**
   - Key point: synchronous code runs first, then microtasks (Promises, `queueMicrotask`), then macrotasks (`setTimeout`, I/O). Be ready to trace output order of a mixed `Promise`/`setTimeout` snippet.

4. **What are the benefits of TypeScript over plain JavaScript in a team setting?**
   - Key point: compile-time type safety, better autocomplete/refactoring, self-documenting interfaces, catches errors before runtime — especially valuable as team/codebase size grows.

5. **Explain `Promise.all` vs `Promise.allSettled` vs `Promise.race`.**
   - Key point: `all` fails fast on first rejection; `allSettled` waits for all and reports each outcome; `race` resolves/rejects on the first settled promise.

---

## 2. Frontend (React)

6. **What problem do React hooks solve compared to class components?**
   - Key point: reusable stateful logic without wrapper-hell (HOCs/render props), simpler lifecycle management, less boilerplate.

7. **Explain the difference between `useEffect` and `useLayoutEffect`.**
   - Key point: `useEffect` runs asynchronously after paint; `useLayoutEffect` runs synchronously before the browser paints — used when you need to measure/mutate the DOM before the user sees a flicker.

8. **How does React's reconciliation (virtual DOM diffing) work at a high level?**
   - Key point: React compares the new virtual DOM tree to the previous one using keys and element type, then applies the minimal set of real DOM updates.

9. **When would you reach for `useMemo`/`useCallback`, and when is it actually unnecessary?**
   - Key point: use them to avoid expensive recomputation or unnecessary re-renders of memoized children; unnecessary for cheap computations — premature memoization adds complexity without benefit.

10. **How do you manage global state in a mid-size React app — Context API vs Redux/Zustand?**
    - Key point: Context is fine for low-frequency updates (theme, auth); dedicated state libraries scale better for frequent updates and complex derived state, and avoid unnecessary re-renders across the tree.

---

## 3. Backend (Node.js / APIs)

11. **How does Node.js handle concurrency despite being single-threaded?**
    - Key point: the event loop + non-blocking I/O via libuv; CPU-heavy work should be offloaded (worker threads, queues) since it blocks the loop.

12. **REST vs GraphQL — when would you pick one over the other?**
    - Key point: REST is simpler, cache-friendly, good for well-defined resources; GraphQL shines when clients need flexible queries and want to avoid over-/under-fetching, at the cost of more complex caching and server logic.

13. **How do you design a rate limiter for a public API?**
    - Key point: mention token bucket / sliding window algorithms, where state is stored (in-memory vs Redis for distributed systems), and how you'd communicate limits to clients (429 status, `Retry-After` header).

14. **Walk through how you'd structure error handling in an Express (or similar) API.**
    - Key point: centralized error-handling middleware, consistent error response shape, distinguishing operational errors (bad input, 404) from programmer errors (bugs), proper logging without leaking stack traces to clients.

15. **How do you handle authentication vs authorization in a full-stack app?**
    - Key point: authentication confirms identity (JWT/session/OAuth), authorization determines permissions (roles/scopes) — be ready to discuss token expiry/refresh strategy and where you'd store tokens (httpOnly cookies vs localStorage, and why).

---

## 4. Databases

16. **When would you choose SQL vs NoSQL for a new feature?**
    - Key point: SQL for relational, transactional data needing strong consistency and joins; NoSQL (document/key-value) for flexible schemas, high write throughput, or denormalized read-heavy access patterns.

17. **Explain database indexing and its trade-offs.**
    - Key point: indexes speed up reads (lookups, sorts) but slow down writes and use extra storage — index columns that are frequently filtered/sorted on, not every column.

18. **What is a database transaction, and what do ACID properties mean?**
    - Key point: Atomicity, Consistency, Isolation, Durability — be ready to give an example where you'd need a transaction (e.g., transferring funds between two accounts).

19. **How would you design a schema for a many-to-many relationship (e.g., users and roles)?**
    - Key point: a join/junction table with foreign keys to both entities, plus any relationship-specific metadata (e.g., `assigned_at`).

20. **What's the N+1 query problem, and how do you avoid it?**
    - Key point: happens when you fetch a list, then query per-item in a loop; fix with eager loading/joins, batching (DataLoader in GraphQL), or a single query with `IN`.

---

## 5. System Design (Mid-Level Scope)

21. **Design a URL shortener. What are the key components?**
    - Key point: hashing/encoding strategy for short codes, a datastore for lookups, handling collisions, read-heavy caching layer, redirect endpoint, analytics considerations.

22. **How would you scale a Node.js API that's suddenly getting 10x traffic?**
    - Key point: horizontal scaling behind a load balancer, caching (Redis/CDN), database read replicas, connection pooling, identifying and offloading slow endpoints, queueing for heavy background work.

23. **How do you approach caching in a full-stack app — what layers exist?**
    - Key point: browser cache, CDN, server-side cache (Redis/Memcached), database query cache — and cache invalidation strategy (TTL vs event-based).

---

## 6. Testing & DevOps Basics

24. **What's your testing strategy across a full-stack app — unit, integration, E2E?**
    - Key point: unit tests for pure logic/components, integration tests for API + DB interactions, E2E (Cypress/Playwright) for critical user flows — and how you balance coverage vs speed of the test suite.

25. **Walk through a CI/CD pipeline you've set up or worked with.**
    - Key point: lint/test on PR, build artifact, staged deployment (staging → production), rollback strategy.

---

## 7. Behavioral (Full-Stack Specific)

26. **Tell me about a time you had to work across the full stack to debug a production issue.**
27. **Describe a time you had to make a trade-off between shipping fast and writing clean/scalable code.**
28. **How do you decide whether a feature belongs in the frontend or backend?**
29. **Tell me about a disagreement with a teammate over technical architecture — how was it resolved?**

---

## Quick Self-Check Before the Interview

- [ ] Can I explain the event loop and trace async output on a whiteboard?
- [ ] Can I white-board a basic schema with a many-to-many relationship?
- [ ] Do I have 2–3 STAR stories ready (a bug fix, a trade-off, a conflict)?
- [ ] Can I explain a caching strategy end-to-end (browser → CDN → server → DB)?
- [ ] Have I reviewed the specific tech stack listed in this company's job description?
