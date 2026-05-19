import GuessButton from "../GuessButton/GuessButton";
import GuessScore from "../GuessScore/GuessScore";
import './GuessRow.css'


export default function GuessRow(props) {
    return (
        <div className="GuessRow">
            <div
                className="rowNum"
                style={{ color: props.inputField && !props.defeat ? 'black' : 'lightgray' }}>
                {props.inputField ? props.rowIdx + 1 : props.rowIdx + 1}
            </div>
            <GuessButton
                color={props.guess.code[0]}
                onClick={props.defeat ? null : () => props.handleColorPick(0)} 
                inputField={props.inputField}/>
            <GuessButton
                color={props.guess.code[1]}
                onClick={props.defeat ? null : () => props.handleColorPick(1)} 
                inputField={props.inputField}/>
            <GuessButton
                color={props.guess.code[2]}
                onClick={props.defeat ? null : () => props.handleColorPick(2)} 
                inputField={props.inputField}/>
            <GuessButton
                color={props.guess.code[3]}
                onClick={props.defeat ? null : () => props.handleColorPick(3)} 
                inputField={props.inputField}/>
            <GuessScore 
                checkGuess={props.checkGuess}
                guess={props.guess}
                score={props.guess.score}
                inputField={props.inputField}
                win={props.win} 
                defeat={props.defeat}/>
        </div>

    );
}
