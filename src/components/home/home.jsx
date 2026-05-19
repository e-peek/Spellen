import './home.css'

export default function Home({ onSelect }) {
    return (
        <div className="Home">
            <div className="game-menu">
                <button className="menu-card" onClick={() => onSelect('mastermind')}>
                    <h2>Mastermind</h2>
                    <p>Kraak de code!</p>
                </button>

                <button className="menu-card" onClick={() => onSelect('tictactoe')}>
                    <h2>Tic Tac Toe</h2>
                    <p>Drie op een rij!</p>
                </button>

                <button className="menu-card" onClick={() => onSelect('battleship')}>
                    <h2>Battleship</h2>
                    <p>Zink de schepen!</p>
                </button>
            </div>
        </div>
    );
}