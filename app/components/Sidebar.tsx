import Link from 'next/link';

export default function Sidebar() {
  const links = [
    { href: "/call-stack", label: "Call Stack" },
    { href: "/hoisting", label: "Hoisting" },
    { href: "/scope", label: "Scope" },
    { href: "/lexical-environment", label: "Lexical Environment" },
    { href: "/temporal-dead-zone", label: "Temporal Dead Zone" },
    { href: "/block-scoping", label: "Block Scoping" },
    { href: "/closures", label: "Closures" },
    { href: "/callback-functions", label: "Callback Functions" },
    { href: "/virtual-dom", label: "Virtual DOM" },
    { href: "/real-dom", label: "Real DOM" },
    { href: "/promises", label: "Promises" },
    { href: "/polyfills", label: "Polyfills" },
    { href: "/events", label: "Events" },
    { href: "/loops", label: "Loops" },
    { href: "/array-functions", label: "Array Functions" },
    { href: "/call-bind-apply", label: "Call, Bind, Apply" },
    { href: "/prototypes", label: "Prototypes" },
    { href: "/array-methods", label: "Array Methods" },
    { href: "/async-events", label: "Async Events" },
    { href: "/array-objects", label: "Array & Objects" },
    { href: "/reverse-string", label: "Reverse String" },
    { href: "/unique-numbers", label: "Unique Numbers" },
  ];

  return (
    <aside className="w-full text-sm pb-10">
      <div className="pb-4">
        <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-semibold tracking-tight">Main Tools</h4>
        <div className="grid grid-flow-row auto-rows-max text-sm">
          <Link href="/compiler" className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:bg-muted font-medium text-foreground">
            🖥️ JS Compiler
          </Link>
          <Link href="/topic-builder" className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:bg-muted font-medium text-foreground">
            🎨 Topic Builder
          </Link>
          <Link href="/js-interview-guide" className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:bg-muted font-medium text-foreground">
            📚 Interview Guide
          </Link>
          <Link href="/fullstack-interview-prep" className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:bg-muted font-medium text-foreground">
            💼 Full Stack Prep
          </Link>
        </div>
      </div>
      <div className="pb-4">
        <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-semibold tracking-tight">JS Topics</h4>
        <div className="grid grid-flow-row auto-rows-max text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:underline text-muted-foreground hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
