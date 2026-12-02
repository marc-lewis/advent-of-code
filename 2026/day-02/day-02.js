const waypointsLenghts = {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6
};
const start = "r";
const steps = "goovrrvvrorvyvyovoooyovgoyyovgrvgrgyorggogyyvyvroggrgygogrroyogoyvoyryrorgvogogvvoorgrogrrrggyvgrgovoovroygyrggrvrrrggyvvgyoyyvrrvryovyvrryrryoogrogovrrorrryyorroroovgorgvvgvrrrovgooryoyovgorvvogrvryyrrvgvgrrrygoyrryrrrvgvrvyyovrgvrorygrorgrrygrgoyoryyogrvvgrrygvoovvvyrrrgrrrvororrrorygrvvorrggrygyorovvrrrorvggrrgovgrorovogggooygrrgvvogvorgygorgrvogryrrrrrvvvyvvrgrgrorvoyogogooogrrgvvvvoyroorvvryggvorrryrorygvrryyvorgyorggovrrgororrvgvgoovooyvvvvyoyovogorrrrryovyrroggooorgvgroryrogggryygvygrrvygroyvrgogrvvogrvrgggggrgroogoryvgrvoororgogggvoyvoooyrvgyvgygovgvrygrvrvyryoyrygvgrvvvryvrggrvorvgyyryrroogovrvooryggvooyvrvrorvvgggyvogorgrrrroyovrrgrrooovovvrogrooyrgoovgvrrgorovgogvoggrorrorrovyggyorrrorrvrryrgorrroyorgrvryogovgvroovvrygvyvrrgrorroggvovooorrgyvgogyrooovyroyrrooyrgvgvoorogrvyvoyygorrrvorroroggrrovvrvrvrrgrorrrgyrygogvyrvrorovyvyrryrvryvrrrgggygrovvrroyvvyyoorvvvvogoyogvoogrrvggyrvgyrooorrrgovvgvyygorgrrvgrrryvrvroororyrorvyrvyvroorvgroor";
const journey = start + steps;

function part1 (journey) {
    let totalDistance = 0;
    
    for (let i = 0; i < journey.length - 1; i++) {
        const start = journey[i];
        const end = journey[i + 1];
        if (!end) {
            return totalDistance;
        }
        // there is a way to do it with % I just can't think of it rn
        let stepDistance = waypointsLenghts[end] - waypointsLenghts[start];
    
        if (stepDistance <= 0) {
            stepDistance = (6 + stepDistance);
        }
        totalDistance += stepDistance;
    }
    return totalDistance;
}

function part2 () {
    const sortedJourney = journey
        .split("")
        .sort((a, b) => {
            return waypointsLenghts[b] - waypointsLenghts[a]
        });
    const firstR = sortedJourney.indexOf('r')
    const rs = sortedJourney.splice(firstR)
    return part1([...rs, ...sortedJourney]);
}


console.log(part1(journey));
console.log(part2());


/* claude's below, pasted in my code above and asked it to optimise (Opus 5.5 in the web UI chat)
what's better?
- dynamically create map (meh)
- dist function (nice)
- mod (yes!)
- counts and repeat () (meh)
*/


// const order = "roygbv";
// const pos = c => order.indexOf(c);
/*
The +5 comes from the range of answers you want. % 6 always gives 0 to 5, but your steps need to be 1 to 6, with a repeated letter counting as a full lap of 6.

If you used + 6, so (d + 6) % 6, you'd get the right answer for every move except a repeat, which would come out as 0 instead of 6. That's the case your original if (stepDistance <= 0) was handling.

The fix is the standard trick for a 1-based modulo range: subtract 1, take the modulo, then add 1 back.
*/
// const dist = (a, b) => (pos(b) - pos(a) + 5) % 6 + 1;

// const steps = "goovrrvvrorvyvyovoooyovgoyyovgrvgrgyorggogyyvyvroggrgygogrroyogoyvoyryrorgvogogvvoorgrogrrrggyvgrgovoovroygyrggrvrrrggyvvgyoyyvrrvryovyvrryrryoogrogovrrorrryyorroroovgorgvvgvrrrovgooryoyovgorvvogrvryyrrvgvgrrrygoyrryrrrvgvrvyyovrgvrorygrorgrrygrgoyoryyogrvvgrrygvoovvvyrrrgrrrvororrrorygrvvorrggrygyorovvrrrorvggrrgovgrorovogggooygrrgvvogvorgygorgrvogryrrrrrvvvyvvrgrgrorvoyogogooogrrgvvvvoyroorvvryggvorrryrorygvrryyvorgyorggovrrgororrvgvgoovooyvvvvyoyovogorrrrryovyrroggooorgvgroryrogggryygvygrrvygroyvrgogrvvogrvrgggggrgroogoryvgrvoororgogggvoyvoooyrvgyvgygovgvrygrvrvyryoyrygvgrvvvryvrggrvorvgyyryrroogovrvooryggvooyvrvrorvvgggyvogorgrrrroyovrrgrrooovovvrogrooyrgoovgvrrgorovgogvoggrorrorrovyggyorrrorrvrryrgorrroyorgrvryogovgvroovvrygvyvrrgrorroggvovooorrgyvgogyrooovyroyrrooyrgvgvoorogrvyvoyygorrrvorroroggrrovvrvrvrrgrorrrgyrygogvyrvrorovyvyrryrvryvrrrgggygrovvrroyvvyyoorvvvvogoyogvoogrrvggyrvgyrooorrrgovvgvyygorgrrvgrrryvrvroororyrorvyrvyvroorvgroor";
// const journey = "r" + steps;

// function part1(path) {
//     let total = 0;
//     for (let i = 1; i < path.length; i++) total += dist(path[i - 1], path[i]);
//     return total;
// }

// function part2(path) {
//     const counts = {};
//     for (const c of path) counts[c] = (counts[c] ?? 0) + 1;
//     const sorted = [..."rvbgyo"].map(c => c.repeat(counts[c] ?? 0)).join("");
//     return part1(sorted);
// }

// console.log(part1(journey));
// console.log(part2(journey));
