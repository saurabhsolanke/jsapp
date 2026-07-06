"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

export default function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const handleSelect = (route: string) => {
    setOpen(false);
    setTimeout(() => {
      router.push(route);
    }, 0);
  };

  const topics = [
    { title: "Hoisting", route: "/hoisting" },
    { title: "Closures", route: "/closures" },
    { title: "Promises", route: "/promises" },
    { title: "Lexical Environment", route: "/lexical-environment" },
    { title: "Temporal Dead Zone", route: "/temporal-dead-zone" },
    { title: "Call Stack", route: "/call-stack" },
    { title: "Scope", route: "/scope" },
    { title: "Block Scoping", route: "/block-scoping" },
    { title: "Call, Bind, Apply", route: "/call-bind-apply" },
    { title: "Async Events", route: "/async-events" },
    { title: "Events", route: "/events" },
    { title: "Callback Functions", route: "/callback-functions" },
    { title: "Array Methods", route: "/array-methods" },
    { title: "Array Functions", route: "/array-functions" },
    { title: "Array Objects", route: "/array-objects" },
    { title: "Virtual DOM", route: "/virtual-dom" },
    { title: "Real DOM", route: "/real-dom" },
    { title: "Unique Numbers", route: "/unique-numbers" },
    { title: "Reverse String", route: "/reverse-string" },
    { title: "Compiler", route: "/compiler" },
    { title: "Topic Builder", route: "/topic-builder" },
    { title: "JS Interview Guide", route: "/js-interview-guide" },
    { title: "Full Stack Prep", route: "/fullstack-interview-prep" },
    { title: "Polyfills", route: "/polyfills" },
    { title: "Prototypes", route: "/prototypes" },
    { title: "React", route: "/react" }
  ];

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 text-sm text-zinc-500 bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-400 px-3 py-1.5 rounded-md hover:bg-zinc-200 dark:hover:bg-zinc-700 transition"
      >
        <Search className="w-4 h-4" />
        <span className="hidden sm:inline-block">Search topics...</span>
        <kbd className="hidden sm:inline-block ml-2 pointer-events-none text-[10px] font-semibold bg-zinc-200 dark:bg-zinc-700 font-mono px-1.5 py-0.5 rounded border border-zinc-300 dark:border-zinc-600">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a topic..." />
        <CommandList>
          <CommandEmpty>No topic found.</CommandEmpty>
          <CommandGroup heading="JavaScript Topics">
            {topics.map((topic) => (
              <CommandItem
                key={topic.route}
                value={topic.title}
                onSelect={() => handleSelect(topic.route)}
                className="cursor-pointer"
              >
                {topic.title}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
