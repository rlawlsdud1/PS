const input = require('fs').readFileSync('/dev/stdin').toString().trim().split('\n');

const [K, N, M] = input[0].split(' ').map(Number)
const edges = input.slice(1, 1 + M).map((v) => v.split(' ').map(Number)) 
const [A, B] = input[1 + M].split(' ').map(Number)

const graph = {}
edges.forEach((v) => {
    const [a, b, t, h] = v
    graph[a] ? graph[a].push([b, t, h]) : graph[a] = [[b, t, h]]
    graph[b] ? graph[b].push([a, t, h]) : graph[b] = [[a, t, h]]
})

class Heap {
    constructor(compare) {
        this.heap = []
        this.compare = compare
    }

    size() {
        return this.heap.length
    }

    push(value) {
        const heap = this.heap
        heap.push(value)

        let idx = heap.length - 1
        while(idx > 0) {
            const parent = Math.floor((idx - 1) / 2)
            if(this.compare(heap[parent], heap[idx]) <= 0) break
            [heap[parent], heap[idx]] = [heap[idx], heap[parent]]
            idx = parent
        }
    }

    pop() {
        const heap = this.heap

        if(heap.length === 0) return undefined
        if(heap.length === 1) return heap.pop()

        const top = heap[0]
        heap[0] = heap.pop()

        let idx = 0
        while(1) {
            let best = idx
            const left = 2 * idx + 1
            const right = 2 * idx + 2

            if(left < heap.length && this.compare(heap[left], heap[best]) < 0) best = left
            if(right < heap.length && this.compare(heap[right], heap[best]) < 0) best = right

            if(idx === best) break
            
            [heap[idx], heap[best]] = [heap[best], heap[idx]]
            idx = best
        }

        return top
    }
}

const pq = new Heap((a, b) => a[1] - b[1])
pq.push([A, 0, 0])

const times = Array.from({length : N + 1}, () => Array.from({length : K + 1}).fill(Infinity))
times[A][0] = 0

while(pq.size() > 0) {
    const [node, time, used_cost] = pq.pop()

    if(node === B) {
        console.log(time)
        process.exit(0)
    }

    if(time > times[node][used_cost]) continue

    for(const [next, weight, cost] of graph[node]) {
        if(time + weight < times[next][used_cost + cost] && used_cost + cost < K) {
            times[next][used_cost + cost] = time + weight
            pq.push([next, time + weight, used_cost + cost])
        }
    }
}

console.log(-1)
