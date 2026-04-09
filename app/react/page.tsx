import CodePlayground from '../components/CodePlayground';

export default function React() {
  return (
    <div>
      <h1>react</h1>
      
      <div className="mt-4">
        <h2>What is react?</h2>
        <p>
          this will be react
        </p>

        <div className="mt-4">
          <h3>Detailed Definition</h3>
          <p className="text-muted">
            very big
          </p>
        </div>

        <CodePlayground 
          title="Try react"
          initialCode={`console.log("hello")`}
        />

        <div className="card mt-4">
          <div className="card-header">
            <h3>Example</h3>
          </div>
          <div className="card-body">
            <pre className="code-block">
{`// Add more examples here`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
