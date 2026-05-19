import './GuessButton.css'

export default function GuessButton(props) {
    return (
        <div
            className= "empty-slot"
            onClick={props.onClick}
            style={{ backgroundColor: props.color || 'transparent',
                border: props.inputField ? '1px solid lightgray' : '1px solid white'}}
        />
    );
}
