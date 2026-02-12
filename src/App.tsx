import { useState, useEffect } from 'react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import './App.css';

function App() {
  const [markdown, setMarkdown] = useState<string>('# Hello World\n\nWelcome to **Try Markdown**!\n\n- Type some markdown on the left\n- See it render on the right\n- Supports code blocks too:\n\n```js\nconsole.log("Hello!");\n```');

  const [theme, setTheme] = useState<'dark' | 'light'>('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Try Markdown</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </header>
      <div className="main-content">
        <Editor value={markdown} onChange={setMarkdown} />
        <Preview markdown={markdown} />
      </div>
      <footer className="app-footer">
        <p>Built with ❤️ by Siva</p>
        <a href="https://www.buymeacoffee.com/sambasivare" target="_blank" rel="noopener noreferrer" className="bmc-button">
          ☕ Buy me a coffee
        </a>
      </footer>
    </div>
  );
}

export default App;
