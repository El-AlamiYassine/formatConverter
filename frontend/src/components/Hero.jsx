import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <header id="home" className="hero">
      <div>
        <h1>Convert Your Data Between Formats</h1>
        <p>Convert JSON, XML and YAML easily with our powerful microservices-based platform.</p>
        <a className="btn primary big" href="#converter">Start Converting <ArrowRight size={18} /></a>
      </div>
      <figure className="demo" aria-label="Example: JSON converted to XML">
        <pre><small>example.json</small>{`{
  "name": "Ada",
  "role": "dev"
}`}</pre>
        <pre><small>example.xml</small>{`<root>
  <name>Ada</name>
  <role>dev</role>
</root>`}</pre>
      </figure>
    </header>
  );
}
