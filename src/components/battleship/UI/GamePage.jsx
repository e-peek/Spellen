import Board from './Board'
import '../styles/board.css'
import { useState } from 'react'
import BoatsInGame from './BoatsInGame'

export default function GamePage(props) {
    const [activePlayer, setActivePlayer] = useState(1);
    const [isWinner, setIsWinner] = useState(false);
    const [guesses, setGuesses] = useState(0);
    const [nameActivePlayer, setNameActivePlayer] = useState(props.player1)

    const toggleTurn = () => {
        setActivePlayer(activePlayer === 1 ? 2 : 1)
        setNameActivePlayer(activePlayer === 1 ? props.player2 : props.player1);
    }

    return (
        <>
            <div >
                <button
                    className="backButton"
                    onClick={props.onBack}>Terug naar Menu</button>
                    <BoatsInGame
                    counts={props.counts}/>
                <div className="GamePage"
                style={props.multiplayer ? {gap: '50px'} : null}>
                    <div>
                        {props.multiplayer ? <p>{props.player1}</p> : null}
                        <Board
                            size={props.size}
                            initialGrid={props.initialGrid}
                            requiredHits={props.requiredHits}
                            multiplayer={props.multiplayer}
                            isTurn={!props.multiplayer || activePlayer === 1}
                            onShoot={props.multiplayer ? toggleTurn : () => { }}
                            setGuesses={setGuesses}
                            setIsWinner={setIsWinner} />
                    </div>
                    <div>
                        {props.multiplayer ?
                            <div>
                                <p>{props.player2}</p>
                                <Board
                                    size={props.size}
                                    initialGrid={props.initialGrid2}
                                    requiredHits={props.requiredHits}
                                    multiplayer={props.multiplayer}
                                    isTurn={activePlayer === 2}
                                    onShoot={toggleTurn}
                                    setGuesses={setGuesses}
                                    isWinner={isWinner}
                                /> </div> : null}
                    </div>
                </div>
            </div>
            <p style={{ color: 'white'}}>{isWinner ? `Gefeliciteerd! Je hebt ${guesses} gokken gedaan!` : (props.multiplayer ? `${nameActivePlayer}, jij bent aan de beurt!` : `Doe een gok!`)}</p>
        </>
    );
}