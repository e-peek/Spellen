export function PlaceBoats(size, selectedBoats) {
    console.log({size});
    const grid = Array.from({ length: size }, () =>
        Array(size).fill({ isShip: false, isClicked: false })
    );

    selectedBoats.forEach((ship) => {
        let placed = false;

        while (!placed) {
            const [row, col] = GenerateRandomCoordinates(size);
            const isHorizontal = Math.random() > 0.5;

            if (canPlaceShip(grid, row, col, ship.length, isHorizontal, size)) {
                for (let i = 0; i < ship.length; i++) {
                    if (isHorizontal) {
                        grid[row][col + i] = { isShip: true, isClicked: false, name: ship.name, id: ship.id };
                    } else {
                        grid[row + i][col] = { isShip: true, isClicked: false, name: ship.name, id: ship.id };
                    }
                }
                placed = true;
                console.log({grid});
            }
        }

    });
    return grid;
}


export function canPlaceShip(grid, row, col, length, isHorizontal, size) {
    for (let i = 0; i < length; i++) {
        let r = row;
        let c = col;
        let sizeGrid = (size - 1);

        if (isHorizontal) {
            c += i;
        } else {
            r += i;
        }

        if (r > sizeGrid || c > sizeGrid) return false;

        if (grid[r][c].isShip) return false;
    }
    return true;
}


export function CheckWin(grid, requiredHits) {
    const shipCount = requiredHits;
    let shipCheck = 0;
    grid.forEach(row => {
        row.forEach(cell => {
            if (cell.isShip && cell.isClicked) {
                shipCheck++;
            }
        });
    });
    return shipCheck === shipCount;
}

export function GenerateRandomCoordinates(size) {
    return [
        Math.floor(Math.random() * size),
        Math.floor(Math.random() * size)
    ]
}