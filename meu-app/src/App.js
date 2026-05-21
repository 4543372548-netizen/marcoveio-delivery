import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="Flash Food Deliverys" alt="logo" />
        <p>
          <code>Flash</code> Food Deliverys
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Acessar plataforma
        </a>
      </header>
    </div>        
  );
}

export default App;
