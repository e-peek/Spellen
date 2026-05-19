import '../styles/board.css'
import { useState } from 'react'
import { PlaceBoats, CheckWin } from '../logic/gameLogic'
import {Cell} from '../UI/Cell'

export default function Board(props){    

    const [gridArray, setGridArray] = useState(props.initialGrid);

    function handleClick(rowIdx, colIdx) {
        const copyGridArray = Array.from(gridArray, (row) => [...row]);
        let copyGuesses = props.guesses;

        if (gridArray[rowIdx][colIdx].isClicked) {
            return;
        }
        copyGridArray[rowIdx][colIdx] = { ...copyGridArray[rowIdx][colIdx], isClicked: true };
        const won = CheckWin(copyGridArray, props.requiredHits);
        if (won){
            props.setIsWinner(true);
        }
        copyGuesses = (copyGuesses + 1);
        setGridArray(copyGridArray);
        props.setGuesses(copyGuesses);
        props.onShoot();
    }

    return (
        <div className={`board ${!props.isTurn && !props.isWinner ? `disabled-board` : ``}`}>
            <div>
                {gridArray.map((row, rowIdx) => (
                    <div key={rowIdx}>
                        {row.map((col, colIdx) => (
                            <Cell
                                key={`${rowIdx}-${colIdx}`}
                                input={gridArray[rowIdx][colIdx]}
                                handleClick={!props.isWinner ? () => handleClick(rowIdx, colIdx) : null} />
                        ))}
                    </div>
                )
                )}
            </div>
        </div>
    );
}