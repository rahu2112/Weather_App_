import Weather from './components/Weather';
import './App.css';

function App() {
  return (
    <div className="app">

      {/* 🔥 Animated Background Blobs */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>
      <div className="blob blob3"></div>

      <Weather/>
    </div>
  );
}

export default App;