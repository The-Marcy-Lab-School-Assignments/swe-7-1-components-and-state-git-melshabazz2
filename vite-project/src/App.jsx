import { useState } from 'react';

const translations = {
  English: 'Good Morning',
  Spanish: 'Buenos Días',
  Creole: 'Bonjou',
  Portuguese: 'Bom Dia',
  French: 'Bonjour',
  Japanese: 'おはようございます',
};

const SizeButtons = ({ size, setSize }) => {
  const handleClick = (change) => {
    setSize((prev) => Math.min(72, Math.max(12, prev + change)));
  };
  return (
    <div>
      <button onClick={() => handleClick(-6)}>A-</button>
      <button onClick={() => handleClick(6)}>A+</button>
    </div>
  );
};

const GreetingDisplay = ({ size, language }) => (
  <h1 style={{ fontSize: `${size}px` }}>{translations[language]}</h1>
);

const LanguageButtons = ({ language, setLanguage, addHistory }) => (
  <div>
    {Object.keys(translations).map((lang) => (
      <button
        key={lang}
        onClick={() => { setLanguage(lang); addHistory(lang); }}
        className={lang === language ? 'active' : ''}
      >
        {lang}
      </button>
    ))}
  </div>
);

const ThemeToggle = ({ isDark, setIsDark }) => (
  <button onClick={() => setIsDark((prev) => !prev)}>
    {isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
  </button>
);

const ClickHistory = ({ history, clearHistory }) => (
  <div>
    <h3>History</h3>
    <ul>
      {history.map((lang, i) => <li key={i}>{lang}</li>)}
    </ul>
    <button onClick={clearHistory}>Clear History</button>
  </div>
);

function App() {
  const [size, setSize] = useState(42);
  const [language, setLanguage] = useState('English');
  const [isDark, setIsDark] = useState(false);
  const [history, setHistory] = useState([]);

  const addHistory = (lang) => {
    setHistory((prev) => [lang, ...prev].slice(0, 5));
  };

  return (
    <div className={`app-container ${isDark ? 'dark' : 'light'}`}>
      <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
      <SizeButtons size={size} setSize={setSize} />
      <GreetingDisplay size={size} language={language} />
      <LanguageButtons language={language} setLanguage={setLanguage} addHistory={addHistory} />
      <ClickHistory history={history} clearHistory={() => setHistory([])} />
    </div>
  );
}

export default App;