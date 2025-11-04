import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="sidebar max-h-screen">
      <h2>JS Topics</h2>
      <ul>
        <li><Link href="/call-stack">Call Stack</Link></li>
        <li><Link href="/hoisting">Hoisting</Link></li>
        <li><Link href="/scope">Scope</Link></li>
        <li><Link href="/lexical-environment">Lexical Environment</Link></li>
        <li><Link href="/temporal-dead-zone">Temporal Dead Zone</Link></li>
        <li><Link href="/block-scoping">Block Scoping</Link></li>
        <li><Link href="/closures">Closures</Link></li>
        <li><Link href="/callback-functions">Callback Functions</Link></li>
        <li><Link href="/virtual-dom">Virtual DOM</Link></li>
        <li><Link href="/real-dom">Real DOM</Link></li>
        <li><Link href="/promises">Promises</Link></li>
        <li><Link href="/polyfills">Polyfills</Link></li>
        <li><Link href="/events">Events</Link></li>
        <li><Link href="/loops">Loops</Link></li>
        <li><Link href="/array-functions">Array Functions</Link></li>
        <li><Link href="/call-bind-apply">Call, Bind, Apply</Link></li>
        <li><Link href="/prototypes">Prototypes</Link></li>
        <li><Link href="/array-methods">Array Methods</Link></li>
        <li><Link href="/async-events">Async Events</Link></li>
        <li><Link href="/array-objects">Array & Objects</Link></li>
        <li><Link href="/reverse-string">Reverse String</Link></li>
        <li><Link href="/unique-numbers">Unique Numbers</Link></li>
      </ul>
    </aside>
  );
}

