import ColorPicker from "../colorpicker/colorpicker";
import GameBoard from "../GameBoard/gameboard";
import './GamePage.css'

export default function GamePage(props) {
    return (
        <div
            className="GamePage">
            {!props.defeat ? (props.win ? <p className="message"> Gewonnen!</p> : <p className="message">Kies een combinatie</p>) : null}
            <div
                className="flex-h align-flex-end">
                <GameBoard
                    colors={props.colors}
                    activeColor={props.activeColor}
                    handleColorPick={props.handleColorPick}
                    guesses={props.guesses}
                    checkGuess={props.checkGuess}
                    defeat={props.defeat}
                    win={props.win}
                    code={props.code}
                />
                <div
                    className="GamePage-controls">
                    <ColorPicker
                        colors={props.colors}
                        onSelect={props.setActiveColor}
                        newGame={props.newGame}
                    />
                </div>
            </div>
        </div>
    )
}