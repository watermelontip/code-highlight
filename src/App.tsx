import { useState, useEffect, useCallback, useRef } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-sql';
import { Header } from './components/Header';

const languages = [
  { id: 'javascript', name: 'JavaScript', sample: 'const greeting = (name) => {\n  return `Hello, ${name}!`;\n};\nconsole.log(greeting("World"));' },
  { id: 'typescript', name: 'TypeScript', sample: 'interface User {\n  id: number;\n  name: string;\n}\nconst getUser = async (id: number): Promise<User> => {\n  const res = await fetch(`/api/users/${id}`);\n  return res.json();\n};' },
  { id: 'python', name: 'Python', sample: 'def fibonacci(n: int) -> list:\n    if n <= 0:\n        return []\n    fib = [0, 1]\n    for i in range(2, n):\n        fib.append(fib[i-1] + fib[i-2])\n    return fib\n\nprint(fibonacci(10))' },
  { id: 'css', name: 'CSS', sample: '.container {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 1rem;\n}\n\n.card {\n  background: linear-gradient(135deg, #667eea, #764ba2);\n  border-radius: 12px;\n  padding: 1.5rem;\n  color: white;\n}' },
  { id: 'json', name: 'JSON', sample: '{\n  "name": "CodeHighlight",\n  "version": "1.0.0",\n  "features": ["syntax highlighting", "multiple languages"],\n  "config": {\n    "theme": "dark",\n    "lineNumbers": true\n  }\n}' },
  { id: 'bash', name: 'Bash', sample: '#!/bin/bash\n\n# Build and deploy\nnpm run build\nif [ $? -eq 0 ]; then\n  echo "Build successful!"\n  git add -A\n  git commit -m "deploy"\n  git push\nelse\n  echo "Build failed!"\n  exit 1\nfi' },
  { id: 'sql', name: 'SQL', sample: 'SELECT u.name, COUNT(o.id) as order_count\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nWHERE u.created_at >= "2026-01-01"\nGROUP BY u.id\nHAVING order_count > 5\nORDER BY order_count DESC\nLIMIT 10;' },
];

function App() {
  const [code, setCode] = useState(languages[0].sample);
  const [lang, setLang] = useState(languages[0].id);
  const [highlighted, setHighlighted] = useState('');
  const codeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      const grammar = Prism.languages[lang];
      if (grammar) {
        setHighlighted(Prism.highlight(code, grammar, lang));
      }
    } catch {}
  }, [code, lang]);

  const handleLangChange = useCallback((newLang: string) => {
    setLang(newLang);
    const found = languages.find(l => l.id === newLang);
    if (found) setCode(found.sample);
  }, []);

  const handleCopy = useCallback(async () => {
    try { await navigator.clipboard.writeText(code); } catch {}
  }, [code]);

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">代码高亮</h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">多语言语法高亮，实时预览</p>
        </div>

        {/* Language selector */}
        <div className="glass-card p-4 sm:p-6 mb-6 animate-fade-in">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-dark-500">语言:</span>
            {languages.map(l => (
              <button key={l.id} onClick={() => handleLangChange(l.id)}
                className={`px-3 py-1.5 text-xs rounded-lg transition-all ${lang === l.id ? 'bg-primary-500 text-white' : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300'}`}>
                {l.name}
              </button>
            ))}
            <div className="flex-1" />
            <button onClick={handleCopy} className="px-3 py-2 text-xs rounded-lg bg-primary-500 hover:bg-primary-600 text-white transition-colors">复制代码</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Input */}
          <div className="glass-card p-4 sm:p-6 animate-fade-in">
            <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-3">输入代码</h3>
            <textarea value={code} onChange={(e) => setCode(e.target.value)}
              className="w-full min-h-[300px] p-4 rounded-lg bg-dark-900 dark:bg-dark-950 border border-dark-700 dark:border-dark-800 focus:border-primary-500 outline-none resize-y font-mono text-sm leading-relaxed text-dark-200 transition-all"
              spellCheck={false} />
          </div>

          {/* Output */}
          <div className="glass-card p-4 sm:p-6 animate-fade-in">
            <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-3">高亮结果</h3>
            <div className="min-h-[300px] rounded-lg bg-dark-900 dark:bg-dark-950 border border-dark-700 dark:border-dark-800 overflow-auto">
              <pre className="p-4"><code ref={codeRef} className={`language-${lang} text-sm leading-relaxed`} dangerouslySetInnerHTML={{ __html: highlighted || code }} /></pre>
            </div>
          </div>
        </div>

        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            CodeHighlight — 代码高亮工具 · 基于 Prism.js ·{' '}
            <a href="https://github.com/watermelontip/code-highlight" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:text-primary-400 transition-colors">GitHub</a>
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
