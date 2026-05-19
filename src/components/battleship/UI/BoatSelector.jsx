import { ships } from '../Logic/constants'
import '../styles/menu.css'

export function BoatSelector({ counts, onChange }) {

    const updateBoat = (name, delta) => {
        const current = counts[name] || 0;
        const next = Math.max(0, current + delta);
        onChange({ ...counts, [name]: next });
    }

    return (
        <div className="shipRow">
            {ships.map((ship) =>
                <div className="shipContainer">
                    <div>{Array.from({length: ship.length}).map ((_, index) =>(
                        <button 
                        className="visualBoat"
                        key={index} />
                    ))}
                    </div>
                    <span> {ship.name} </span>
                    <div>
                        <button
                            className='shipButton'
                            onClick={() => updateBoat(ship.name, -1)}
                        >
                            {"<"}
                        </button>
                        <span
                            className='shipButton'>
                            {counts[ship.name]}
                        </span>
                        <button
                            className='shipButton'
                            onClick={() => updateBoat(ship.name, +1)}
                            disabled={counts[ship.name] >= 2}>
                            {">"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}