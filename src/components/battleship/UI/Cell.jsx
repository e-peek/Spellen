export function Cell(props) {
    const buttonClass = `cell ${(props.input.isShip && props.input.isClicked) ? props.input.name : (props.input.isClicked ? "noShip" : "")}`;
    return (
        <button
            className={buttonClass}
            onClick={() => props.handleClick()}>
            {props.input.isShip && props.input.isClicked && (
                <div className="Bomb-Hit" />
            )}
        </button>
    )
}