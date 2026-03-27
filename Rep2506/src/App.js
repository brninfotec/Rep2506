import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          created the file
          <p>Updated file on 27th</p>
        </p>
        <a
          className="App-link"
          href="https://en.wikipedia.org/wiki/Rama_Navami"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ramanavami
        </a>
      </header>
    </div>
  );
}

export default App;
