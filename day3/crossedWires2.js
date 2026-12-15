const { wire1, wire2 } = require("./points");

// const wire1 = "R8,U5,L5,D3";
// const wire2 = "U7,R6,D4,L4";

const path1 = wire1.split(",");
const path2 = wire2.split(",");


const getNextVector = (center, point) => {
    switch (point[0]) {
        case 'R': center.x += Number(point.slice(1)); break;
        case 'L': center.x -= Number(point.slice(1)); break;
        case 'U': center.y += Number(point.slice(1)); break;
        case 'D': center.y -= Number(point.slice(1)); break;
    }

    return center;
};

const getVectors = (path) => {
    let center = { x: 0, y: 0 };
    const array = [{ ...center }];
    for (const point of path) {
        const a = getNextVector(center, point);
        array.push({ ...a });
    }

    return array;
}

const getRange = (current, next) => {
    const range = [];

    if (current.x === next.x) {
        if (current.y < next.y) {
            for (let i = current.y + 1; i <= next.y; i++) {
                range.push({ x: current.x, y: i });
            }
        } else {
            for (let i = current.y - 1; i >= next.y; i--) {
                range.push({ x: current.x, y: i });
            }
        }
    } else {
        if (current.x < next.x) {
            for (let i = current.x + 1; i <= next.x; i++) {
                range.push({ x: i, y: current.y });
            }
        } else {
            for (let i = current.x - 1; i >= next.x; i--) {
                range.push({ x: i, y: current.y });
            }
        }
    }

    return range;
}

const getAllPoints = (vectors) => {
    const path = [];
    for (let i = 0; i < vectors.length - 1; i++) {
        const a = getRange(vectors[i], vectors[i + 1]);
        path.push(...a);
    }

    return path;
}

const getIntersectingPoints = (route1, route2) => {
    const intersectingPoints = [];

    for (const i in route1) {
        for (const j in route2) {
            if (route1[i].x === route2[j].x && route1[i].y === route2[j].y) {
                intersectingPoints.push({ x: Number(i) + 1, y: Number(j) + 1 });
            }
        }
    }

    return intersectingPoints;
}

const getdistances = (points) => {
    return points.map(({ x, y }) => x + y);
}

const vectors1 = getVectors(path1);
const vectors2 = getVectors(path2);

const route1 = getAllPoints(vectors1);
const route2 = getAllPoints(vectors2);

const intersectingPoints = getIntersectingPoints(route1, route2);

console.log(Math.min(...getdistances(intersectingPoints)));

