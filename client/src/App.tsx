import { ThemeProvider, useTheme } from './context/ThemeContext';

function ThemeTest() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <div className='bg-surface border border-line p-6 rounded-x1'>
      {theme}
      <button onClick={toggleTheme} className='bg-mint text-mint-text px-4 py-2 rounded-lg'>Toggle Theme</button>
    </div>
  )
}

function App() {
  return (
    <div>
      <h1>The Geek Peek</h1>
      <ThemeProvider>
        <ThemeTest />
      </ThemeProvider>
    </div>
  );
}

export default App;