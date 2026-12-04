const line = 'brgvvbbrbvgbgbrggoogrrrgvborrbrrrogrvbgobrrrgrbgrbvgrvrrgbbbrgrvgbrgbbgoogbrgggrvrrrrrrvrbbogbbbvroovgrggvobrgbrorbogorbbbovoorogrrbgvrgrrroobrvrorrgggvbovbrbgrgbroovrogogrbgbvgoggvobgrvbvgoogroorgbrrvvrbgrgvovbgggvooorgrrvbbrbgbgbbrogogbovrrbborvrgogrogovrrbvrgrbggrrggggrbgbrvogbggrvgvrrbobrovgvbrvgbrobrrrrrbgrrbvrogrboogrorrbvbgrggrrbrrbborrrbgvgrbrgogvorrgbbgbgobvgrgbbggrrbrrbggrvgggvrovrroggrorrrvgrvovvvrrbbbrbrvbbvrrorgborbbgrggrbvvgvbbbgrbgoovvbgbvgogovrvrgggbggrorgggrrbboboobogrbbrrvgrbgbbvrbrogogbgrbbgvgorogbvgrgobvrvgooovrgovgrvgrgvbbbvggggrrrggoobvvvvrorvbgogrrbgbbrgvgrvbvggogbogvrrgrvobborvbrorborbrvgrrrroggggvggvgggbgbvbbrooggvgbbovrovrbrrroogobvobrvrggvgogororbggoobggbbooboovrvogorvvbggrbgrbrbgoggbbvrogoorogrgbbggorgbggggogbovrrgrbrobrgroobbggbgbrrgrrrbgbrgbbrvggrbvgroogrrrrrbbrgvgvgorovvvobbgoobovvrvgobroggbgbgbbbvrggbgorogogvrgggoboogvvvrrbbogorgrgrrorrrgrrrrvrgbrbbgrrgvggvogogbvororrrobggrrogovbbrobogbbovrrgrgvgrrrorvgbrbbgbgrvorrrbvoovrggbvbgrgvrorvobvgrrgvgrrovbrbgvbbobgrggogbborrrrbrrbbgogovrrrogoggrovrrgrrvgvggvgrobbobvoovrggo';
const ord = 'roygbv';
const tests = [
    ['rrrrrvvvvbbbggyo', 91],
    ['rybryb', 32],
    ['vrvbvg', 33],
    ['groovyyoyo', 55],
    ['roygbvroygbvroygbv', 103],
    [line, 6367],
];
part1();
part2(line);
// tests.forEach(T => { part2(...T)});

function part2(target, a) {
    let i = 0;
    let prev = '';
    let letter = '';
    let distance = 0;
    
    do {
        if (prev) {
            let index = ord.indexOf(letter) -1;
            if (index < 0) {
                index += 6;
            }
            letter = ord[index];
        } else {
            prev = 'r';
            letter = ord[0];    
        }
        const reg = new RegExp(letter, 'g');
        const count = target.match(reg)?.length ?? 0;
        if (count !== 0) {
            const letI = ord.indexOf(letter);
            const preI = ord.indexOf(prev);
            let gap = letI - preI;
            if (gap < 1) {
                gap += 6;
            }
            distance += gap;
            distance += (count - 1) * ord.length;
            prev = letter;
        }

        i++;
    } while (i < ord.length);

    if (a) {
        console.log('total:', distance, '|', a, distance === a ? 'Pass' : 'Fail' );
    } else {
        console.log('distance', distance);
    }

    return distance;
}

function part1() {
    let distance = 0; 
    let position = getIndex('r'); // start at R 

    for (let i = 0; i < line.length; i++) { 
        let travel = 0; 
        const next = getIndex(line[i]); 
    if (next > position) { 
        travel = next - position; 
    } else { 
        travel = 6 + next - position; 
    } 
    position = next; 
    distance += travel; 
    } 
    console.log('distance', distance); 
}
function getIndex(char) { 
    switch(char) { 
    case 'r': return 0; 
    case 'o': return 1; 
    case 'y': return 2; 
    case 'g': return 3; 
    case 'b': return 4; 
    case 'v': return 5; 
    } 
}
