import { PlaceBoats } from '../Logic/gameLogic';
import { ships } from '../Logic/constants';
import { useState } from 'react'
import { BoatSelector } from './BoatSelector'

export default function Menu(props) {
    const [size, setSize] = useState(10);
    const [multiplayer, setMultiplayer] = useState(false);
    const [namePlayer1, setNamePlayer1] = useState("Player 1");
    const [namePlayer2, setNamePlayer2] = useState("Player 2");

    const [boatCounts, setBoatCounts] = useState({
        Carrier: 1,
        Battleship: 1,
        Destroyer: 1,
        Submarine: 1,
        PatrolBoat: 1
    });

    const startClick = () => {
        const selectedBoats = [];
        let shipCount = 0;
        ships.forEach(shipType => {
            const count = boatCounts[shipType.name] || 0;
            for (let i = 0; i < count; i++) {
                selectedBoats.push({
                    name: shipType.name,
                    length: shipType.length,
                    id: `${shipType.name}-${i}`
                });
                shipCount += shipType.length;
            }
        });
        if (selectedBoats.length === 0) {
            alert("Select a minimum of one boat!")
            return;
        }

        const generatedGrid = PlaceBoats(size, selectedBoats);
        const generateGrid2 = PlaceBoats(size, selectedBoats);

        props.onStart({
            grid: generatedGrid,
            grid2: generateGrid2,
            size: size,
            requiredHits: shipCount,
            multiplayer: multiplayer,
            player1: namePlayer1,
            player2: namePlayer2,
            boatCounts: boatCounts
        });
    };

    return (
        <div className="container">
            <div>
                <p>Select players</p>
                <div className="multiplayer">
                    <button
                        className={!multiplayer ? "selectedSize" : "size"}
                        onClick={() => setMultiplayer(false)}>1</button>
                    <button
                        className={multiplayer ? "selectedSize" : "size"}
                        onClick={() => setMultiplayer(true)}>2</button>
                </div>
                {multiplayer ? <div>
                    <input
                        className="inputName"
                        type="text"
                        value={namePlayer1}
                        onChange={(e) => setNamePlayer1(e.target.value)} />
                    <input
                        className="inputName"
                        type="text"
                        value={namePlayer2}
                        onChange={(e) => setNamePlayer2(e.target.value)} />
                </div> : null}
            </div>
            <div>
                <p>Select Ocean Size</p>
                <div className="sizeSelector">
                    <button
                        className={size === 8 ? "selectedSize" : "size"}
                        onClick={() => setSize(8)}>8</button>
                    <button
                        className={size === 10 ? "selectedSize" : "size"}
                        onClick={() => setSize(10)}>10</button>
                    <button
                        className={size === 12 ? "selectedSize" : "size"}
                        onClick={() => setSize(12)}>12</button>
                </div>
            </div>
            <div>
                <p>Select Battleships</p>
                <BoatSelector counts={boatCounts} onChange={setBoatCounts} />
            </div>
            <button onClick={startClick} className="startButton">Start Game</button>
        </div>

    );
}