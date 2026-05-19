import GuessButton from "../GuessButton/GuessButton";
import GuessScore from "../GuessScore/GuessScore";
import './GuessRow.css'

export default function AnswerRow(props) {
    return (
        <div className="GuessRow">
            <div
                className="rowNum">
            </div>
            <GuessButton
                color={props.code[0]}/>
            <GuessButton
                color={props.code[1]}/>
            <GuessButton
                color={props.code[2]}/>
            <GuessButton
                color={props.code[3]}/>
            {/* <GuessScore 
                checkGuess={props.checkGuess}
                guess={props.guess}
                score={props.guess.score}
                inputField={props.inputField}
                win={props.win} /> */}
        </div>

    );
}
