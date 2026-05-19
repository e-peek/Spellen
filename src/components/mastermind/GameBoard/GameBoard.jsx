import GuessRow from '../GuessRow/GuessRow'
import AnswerRow from '../GuessRow/AnswerRow'

export default function GameBoard(props) {

    return (
        <div className="GameBoard">
            {props.guesses.map((currentGuess, index) => (
                <GuessRow
                    key={index}
                    rowIdx={index}
                    activeColor={props.activeColor}
                    handleColorPick={props.handleColorPick}
                    guess={currentGuess}
                    checkGuess={props.checkGuess}
                    inputField={index === props.guesses.length - 1}
                    defeat={props.defeat}
                    code={props.code}
                    win={props.win}
                />
            ))}
            {props.defeat && (
                <>
                    <p style={{ fontWeight: "bold" }}>De code was:</p>
                    <AnswerRow
                        defeat={props.defeat}
                        code={props.code}
                        win={props.win}
                    />
                </>
            )}


        </div>
    );
}