const { wire1, wire2 } = require("./points");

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
        const min = Math.min(current.y, next.y);
        const max = Math.max(current.y, next.y);
        for (let i = min + 1; i <= max; i++) {
            range.push({ x: current.x, y: i });
        }
    } else {
        const min = Math.min(current.x, next.x);
        const max = Math.max(current.x, next.x);
        for (let i = min + 1; i <= max; i++) {
            range.push({ x: i, y: current.y });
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
    for (const ele of route1) {
        for (const ele2 of route2) {
            if (ele.x === ele2.x && ele.y === ele2.y)
                intersectingPoints.push(ele)
        }
    }

    return intersectingPoints;
}

const getdistances = (points, center) => {
    const { x: x1, y: y1 } = center;
    return points.map(({ x, y }) => Math.abs(x - x1) + Math.abs(y - y1));
}

const vectors1 = getVectors(path1);
const vectors2 = getVectors(path2);

const route1 = getAllPoints(vectors1);
const route2 = getAllPoints(vectors2);

const intersectingPoints = getIntersectingPoints(route1, route2);

console.log(Math.min(...getdistances(intersectingPoints, { x: 0, y: 0 })));

