import Link from 'next/link';

export default function Home() {
  return (
    <div className="hero">
    <div className="">
      <h1>JavaScript Learning Hub</h1>
      <div className="bg-theme-accent">
      </div>
      <div className="mt-4">
        <h2>Start Your Learning Journey</h2>
        <p className="mt-2">
          Welcome to your comprehensive JavaScript learning platform! Explore fundamental and advanced 
          JavaScript concepts with detailed explanations and practical code examples.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          <div className="card">
            <div className="card-body">
              <h3>🔧 Core Concepts</h3>
              <p>Learn about call stack, hoisting, scope, and lexical environment</p>
              <Link href="/call-stack" className="btn btn-primary">Start Learning</Link>
            </div>
          </div>
          
          <div className="card">
            <div className="card-body">
              <h3>🚀 Advanced Topics</h3>
              <p>Master closures, promises, prototypes, and async programming</p>
              <Link href="/closures" className="btn btn-primary">Explore</Link>
            </div>
          </div>
          
          <div className="card">
            <div className="card-body">
              <h3>🌐 DOM Manipulation</h3>
              <p>Understand virtual DOM, real DOM, and events</p>
              <Link href="/virtual-dom" className="btn btn-primary">Learn DOM</Link>
            </div>
          </div>
          
          <div className="card">
            <div className="card-body">
              <h3>📚 Array Methods</h3>
              <p>Deep dive into array functions and methods</p>
              <Link href="/array-methods" className="btn btn-primary">Practice</Link>
            </div>
          </div>
          
          <div className="card">
            <div className="card-body">
              <h3>🎯 Practical Examples</h3>
              <p>Solve real problems like reversing strings and finding unique numbers</p>
              <Link href="/reverse-string" className="btn btn-primary">Try Examples</Link>
            </div>
          </div>
          
          <div className="card">
            <div className="card-body">
              <h3>🔄 Functions & Context</h3>
              <p>Learn call, bind, apply, and callback functions</p>
              <Link href="/call-bind-apply" className="btn btn-primary">Deep Dive</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
