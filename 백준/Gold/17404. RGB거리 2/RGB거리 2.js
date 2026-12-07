const input = require('fs').readFileSync('/dev/stdin').toString().trim().split('\n');

let answer = Infinity
const N = Number(input[0])
const numbers = input.slice(1, 1 + N).map((v) => v.split(' ').map(Number))

for(let count = 0; count < 3; count++) {
    // 0 : R, 1 : G, 2 : B
    const first_color = numbers[0][count]

    const dp_table = Array.from({length : N}, () => Array.from({length : 3}).fill(Infinity))
    dp_table[0][count] = first_color
	
    for(let i = 1; i < N; i++) {
        dp_table[i][0] = Math.min(dp_table[i - 1][1], dp_table[i - 1][2]) + numbers[i][0]
        dp_table[i][1] = Math.min(dp_table[i - 1][0], dp_table[i - 1][2]) + numbers[i][1]
        dp_table[i][2] = Math.min(dp_table[i - 1][0], dp_table[i - 1][1]) + numbers[i][2]
    }

    for (let j = 0; j < 3; j++) {
    	if (j === count) continue
    	answer = Math.min(answer, dp_table[N - 1][j])
	}
}

console.log(answer)