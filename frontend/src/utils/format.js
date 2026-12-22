// Indente le XML renvoyé sur une seule ligne par le backend (affichage uniquement)
export function formatXml(xml) {
  const tokens = (xml.match(/<[^>]*>|[^<]+/g) || []);
  const lines = [];
  let depth = 0;
  const add = (s) => lines.push('  '.repeat(depth) + s);
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.startsWith('</')) { depth = Math.max(depth - 1, 0); add(t); }
    else if (t.startsWith('<') && !/^<[?!]|\/>$/.test(t)) {
      if (tokens[i + 1]?.startsWith('</')) add(t + tokens[++i]);
      else if (tokens[i + 2]?.startsWith('</') && !tokens[i + 1].startsWith('<')) add(t + tokens[++i] + tokens[++i]);
      else { add(t); depth++; }
    } else if (t.trim()) add(t.trim());
  }
  return lines.join('\n');
}

const STRING = `"(?:\\\\.|[^"\\\\\\n])*"`;
const RULES = {
  json: [['key', `${STRING}(?=\\s*:)`], ['str', STRING], ['num', '-?\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?'],
    ['bool', '\\b(?:true|false|null)\\b'], ['punct', '[{}\\[\\],:]']],
  xml: [['comment', '<!--[\\s\\S]*?-->'], ['tag', '<[/?]?[^\\s/>?]+|[/?]?>'], ['key', '[\\w:.-]+(?==")'], ['str', '"[^"<\\n]*"']],
  yaml: [['comment', '(?<=^|\\s)#.*'], ['key', `^[ \\t]*(?:- )?(?:${STRING}|[^\\s#:'"\\-][^:\\n]*)(?=:(?:\\s|$))`],
    ['str', `${STRING}|'[^'\\n]*'`], ['num', '(?<=[:-] )-?\\d+(?:\\.\\d+)?$'],
    ['bool', '(?<=[:-] )(?:true|false|null)$'], ['punct', '^---|^[ \\t]*-(?= )|:(?=\\s|$)']],
};

// Découpe le texte en [type, texte] pour la coloration
export function tokenize(text, format) {
  const re = new RegExp(RULES[format].map(([name, src]) => `(?<${name}>${src})`).join('|'), 'gm');
  const out = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) out.push(['', text.slice(last, m.index)]);
    out.push([Object.keys(m.groups).find((k) => m.groups[k] !== undefined), m[0]]);
    last = m.index + m[0].length;
  }
  out.push(['', text.slice(last)]);
  return out;
}
