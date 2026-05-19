import './ColorPicker.css'

export default function ColorPicker(props) {

    return (
        <>
        <div
            className="ColorPicker">
            {props.colors.map((color) =>
                <button
                    key={color}
                    className="button"
                    style={{
                        backgroundColor: color
                    }}
                    onClick={() => props.onSelect(color)}
                />
            )}
        </div>
        <button
        className="NewGame"
        onClick={props.newGame}>⟳</button>
        </>
    );
}