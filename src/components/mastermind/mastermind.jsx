import './mastermind.css'
import { useState } from 'react'
import GamePage from './GamePage/GamePage';

const colors = ['#FFB400', '#FF5A5F', '#8CE071', '#00D1C1', '#007A87', '#7B0051']


export default function Mastermind(props) {
    const [activeColor, setActiveColor] = useState('#FFF');
    const [guesses, setGuesses] = useState([getNewGuess()]);
    const [defeat, setDefeat] = useState(false);
    const [win, setWin] = useState(false);
    const [code, setCode] = useState(generateCode());

    function getInitialState() {
        setDefeat(false);
        setGuesses([getNewGuess()]);
        setCode(generateCode());
        setWin(false);
    }
    function generateCode() {
        let numColors = colors.length;
        return new Array(4).fill().map(() => colors[Math.floor(Math.random() * numColors)]);
    }

    function getNewGuess() {
        return {
            code: [null, null, null, null],
            score: {
                perfect: 0,
                almost: 0
            }
        };
    }

    function handleNewGame() {
        getInitialState();
    }

    function handleColorPick(buttonIdx) {
        const guessesCopy = [...guesses];
        const currentGuessIdx = guessesCopy.length - 1;
        const currentGuess = { ...guessesCopy[currentGuessIdx] };
        const codeCopy = [...currentGuess.code];

        codeCopy[buttonIdx] = activeColor;
        currentGuess.code = codeCopy;
        guessesCopy[currentGuessIdx] = currentGuess;

        setGuesses(guessesCopy);
    }

    function checkGuess() {
        const currentGuess = guesses[guesses.length - 1];
        const userCode = currentGuess.code;

        let secretCopy = [...code];
        let guessCopy = [...userCode];

        let perfect = 0;
        let almost = 0;

        for (let i = 0; i < 4; i++) {
            if (guessCopy[i] === secretCopy[i]) {
                perfect++;
                secretCopy[i] = null;
                guessCopy[i] = null;
            }
        }

        for (let i = 0; i < 4; i++) {
            if (guessCopy[i] !== null) {
                const foundIdx = secretCopy.indexOf(guessCopy[i]);
                if (foundIdx !== -1) {
                    almost++;
                    secretCopy[foundIdx] = null;
                }
            }
        }

        const guessesCopy = [...guesses];
        guessesCopy[guesses.length - 1].score = { perfect, almost };



        setGuesses(guessesCopy);

        if (guesses.length === 10 && !win) {
            setDefeat(true);
            guessesCopy.push();
            console.log("de geheime code is", code)
        } else if (perfect >= 4) {
            setWin(true);
        } else {
            guessesCopy.push(getNewGuess());
        }
    }


    return (
        <div className='bodyMastermind'>
            <button 
            className='backButton'
            onClick={props.onBack}>← Stop spel </button>
            <GamePage
                activeColor={activeColor}
                setActiveColor={setActiveColor}
                colors={colors}
                guesses={guesses}
                generateCode={generateCode}
                handleColorPick={handleColorPick}
                checkGuess={checkGuess}
                newGame={handleNewGame}
                defeat={defeat}
                win={win}
                code={code}
            />
        </div>

    );
}