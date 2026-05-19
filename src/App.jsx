import './App.css'
import Tictactoe from './components/tic-tac-toe/tic-tac-toe.jsx'
import Mastermind from './components/mastermind/mastermind.jsx'
import BattleShipMain from './components/battleship/BattleShipMain.jsx'
import Home from './components/home/home.jsx'
import { useState } from 'react';

function App() {
  const [page, setPage] = useState('home');
  const goToHome = () => setPage('home');

  return (
    <div className="app">
      {page === 'home' && (
        <Home onSelect={setPage} />
      )}
      {page === 'mastermind' && (
        <Mastermind onBack={goToHome} />
      )}
      {page === 'tictactoe' && (
        <Tictactoe onBack={goToHome} />
      )}
      {page === 'battleship' && (
        <BattleShipMain onBack={goToHome} />
      )}
      </div>
      );
}

      export default App
