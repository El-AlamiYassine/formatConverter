import { useState } from 'react';
import { ArrowLeftRight, Copy, FileCode, Loader2, Play, Trash2 } from 'lucide-react';
import CodeEditor from './CodeEditor';
import { formatXml } from '../utils/format';
import { convert, FORMATS, isSupported } from '../services/conversionService';

const SAMPLES = {
  json: '{\n  "name": "FormatConverter",\n  "formats": ["json", "xml", "yaml"]\n}',
  xml: '<root>\n  <name>FormatConverter</name>\n  <version>1</version>\n</root>',
  yaml: 'name: FormatConverter\nformats:\n  - json\n  - xml\n  - yaml',
};

function validate(format, text) {
  if (!text.trim()) return 'Enter some data to convert.';
  if (format === 'json') {
    try { JSON.parse(text); } catch (e) { return `Invalid JSON: ${e.message}`; }
  }
  if (format === 'xml' && new DOMParser().parseFromString(text, 'application/xml').querySelector('parsererror'))
    return 'Invalid XML: check that every tag is closed and there is a single root element.';
  return '';
}

export default function Converter() {
  const [from, setFrom] = useState('json');
  const [to, setTo] = useState('xml');
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const reset = () => { setResult(''); setError(''); setCopied(false); };
  const changeFrom = (f) => {
    setFrom(f);
    if (!isSupported(f, to)) setTo(FORMATS.find((t) => isSupported(f, t)));
    reset();
  };

  async function run() {
    reset();
    const problem = validate(from, input);
    if (problem) return setError(problem);
    setLoading(true);
    try { const data = await convert(from, to, input);
      setResult(to === 'xml' ? formatXml(data) : data); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }

  const swap = () => { setFrom(to); setTo(from); if (result) setInput(result); reset(); };
  const copy = async () => {
    try { await navigator.clipboard.writeText(result); setCopied(true); }
    catch { setError('Copy failed. Select the result and copy it manually.'); }
  };

  return (
    <section id="converter" className="converter">
      {/* fieldset : bloque la saisie pendant la requête */}
      <h2>Converter</h2>
      <fieldset disabled={loading}>
        <div className="bar">
          <select aria-label="Source format" value={from} onChange={(e) => changeFrom(e.target.value)}>
            {FORMATS.map((f) => <option key={f} value={f}>{f.toUpperCase()}</option>)}
          </select>
          <button className="btn" onClick={swap} disabled={!isSupported(to, from)}><ArrowLeftRight size={16} /> Swap</button>
          <select aria-label="Target format" value={to} onChange={(e) => { setTo(e.target.value); reset(); }}>
            {FORMATS.map((f) => <option key={f} value={f} disabled={!isSupported(from, f)}>{f.toUpperCase()}</option>)}
          </select>
        </div>
        <div className="panes">
          <CodeEditor label="Input Data" format={from} value={input} placeholder={`Paste your ${from.toUpperCase()} here`}
            onChange={(e) => { setInput(e.target.value); reset(); }} />
          <CodeEditor label="Converted Result" format={to} value={result} readOnly placeholder="The result appears here" />
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="bar">
          <button className="btn primary" onClick={run}>
            {loading ? <><Loader2 size={16} className="spin" /> Converting…</> : <><Play size={16} /> Convert</>}
          </button>
          <button className="btn" onClick={() => { setInput(SAMPLES[from]); reset(); }}><FileCode size={16} /> Load example</button>
          <button className="btn" onClick={() => { setInput(''); reset(); }}><Trash2 size={16} /> Clear</button>
          <button className="btn" onClick={copy} disabled={!result}><Copy size={16} /> {copied ? 'Copied' : 'Copy'}</button>
        </div>
      </fieldset>
    </section>
  );
}
