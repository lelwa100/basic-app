import logo from './logo.svg';
import './App.css';
import Welcome from './components/Welcome';
import Profile from './components/Profile';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to React</h1>
     <Welcome></Welcome>
     <Profile></Profile>
      </header>
    </div>
  );
}

export default App;
