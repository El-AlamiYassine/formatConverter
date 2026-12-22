import { Files, Zap, Network, Plug } from 'lucide-react';

const items = [
  [Files, 'Multiple Format Support', 'JSON and YAML to XML, and XML back to JSON or YAML.'],
  [Zap, 'Fast Conversion', 'Paste your data and get the result in one request.'],
  [Network, 'Microservices Architecture', 'Separate Spring Boot services behind one API Gateway.'],
  [Plug, 'REST API Integration', 'Plain-text POST endpoints you can call from your own tools.'],
];

export default function Features() {
  return (
    <section className="features">
      {items.map(([Icon, title, text]) => <div key={title}><Icon /><h3>{title}</h3><p>{text}</p></div>)}
    </section>
  );
}
