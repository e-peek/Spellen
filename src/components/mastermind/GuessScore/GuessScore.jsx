import './GuessScore.css'


export default function GuessScore(props) {
    let scores = ('P'.repeat(props.score.perfect) + 'A'.repeat(props.score.almost) +
        'I'.repeat(4 - props.score.perfect - props.score.almost)).split('');

    let baseStyle = {
        width: 5,
        height: 5,
        margin: 1,
        border: '2px solid',
        borderRadius: '50%'
    };

    let pegStyles = {
        'P': {
            borderColor: 'black',
            backgroundColor: 'black'
        },
        'A': {
            borderColor: 'black',
            backgroundColor: 'white'
        },
        'I': {
            borderColor: 'white',
            backgroundColor: 'lightgrey'
        }
    };
    function Score() {
        return (
            <div className='GuessScore'>
                {scores.map((letter, idx) =>
                    <div
                        key={idx}
                        style={{ ...baseStyle, ...pegStyles[letter] }} />
                )}
            </div>
        )
    }

    return (
        <div className="scoreContainer">
            {props.inputField && !props.win && !props.defeat ?
                <button
                    disabled={props.guess.code.includes(null)}
                    onClick={props.checkGuess}
                >✓</button> :
                <Score score={props.guess.score} />}
        </div>
    );
}