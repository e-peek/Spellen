import { ships } from '../Logic/constants'
import '../styles/menu.css'

export default function BoatsInGame({ counts }) {

    return (
        <div className="boatsInGame">
            {ships.map((ship) => (
                counts[ship.name] > 0 && (
                    Array.from({ length: counts[ship.name] }).map((_, boatIndex) => (
                        <div className="shipContainer" key={`${ship.name}-${boatIndex}`}>
                            <div>{Array.from({ length: ship.length }).map((_, index) => (
                                <button
                                    className="visualBoat"
                                    key={index} />
                            ))}
                            </div>
                            <span> {ship.name} </span>
                        </div>
                    ))
                )
            )

            )}
        </div>
    );
}