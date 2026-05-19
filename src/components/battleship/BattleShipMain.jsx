import './styles/board.css'
import { useState } from 'react'
import Menu from './UI/Menu';
import GamePage from './UI/GamePage';



export default function BattleShipMain(props) {
    const [view, setView] = useState('START_MENU');
    const [settings, setSettings] = useState({ size: 0, grid: [], grid2: [], requiredHits: 0, multiplayer: false, player1: "", player2: "", boatCounts: [] });


    const handleStartGame = (setUpData) => {
        setSettings({
            size: setUpData.size,
            grid: setUpData.grid,
            grid2: setUpData.grid2,
            requiredHits: setUpData.requiredHits,
            multiplayer: setUpData.multiplayer,
            player1: setUpData.player1,
            player2: setUpData.player2,
            boatCounts: setUpData.boatCounts
        });
        setView('GAME')
    };

    return (
        <div className="bodyBattleShip">
            {view === 'START_MENU' &&
                <div>
                    <button className="backButton"
                        onClick={props.onBack} > ← Stop spel </button>
                    <Menu
                        onBack={props.onBack}
                        onStart={handleStartGame} />
                </div>}
            {view === 'GAME' && (
                <GamePage
                    size={settings.size}
                    initialGrid={settings.grid}
                    initialGrid2={settings.grid2}
                    requiredHits={settings.requiredHits}
                    multiplayer={settings.multiplayer}
                    player1={settings.player1}
                    player2={settings.player2}
                    counts={settings.boatCounts}
                    onBack={() => setView('START_MENU')}
                />
            )}
        </div>
    );
}