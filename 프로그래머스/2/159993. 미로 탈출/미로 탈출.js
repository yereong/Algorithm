
//각 칸은 통로 또는 벽
//문과 레버는 통로 중 한칸에 있음
//출발 -> 레버 -> 문

//미로에서 한칸을 이동하는데 1초, 최대한 빠르게 나가는데 걸리는 시간

class Queue {
    items = [];
    front = 0;
    rear = 0;
    
    push(item) {
        this.items.push(item);
        this.rear++;
    }
    
    pop(item) {
        return this.items[this.front++];
    }
    
    isEmpty() {
        return this.front === this.rear;
    }
}

function isValidMove(ny, nx, n, m, maps){
    return 0 <= ny && ny < n && 0 <= nx && nx < m && maps[ny][nx] !== 'X';
}

function appendToQueue(ny,nx,k,time,visited,q){
    if (!visited[ny][nx][k]) {
        q.push([ny,nx,k,time+1]);
        visited[ny][nx][k] = true;
        
    }
}

function solution(maps) {
    const n = maps.length;
    const m = maps[0].length;
    const visited = Array.from({length:n},()=> Array(m).fill(false).map(()=>Array(2).fill(false)));
    
    const dy = [-1, 1, 0, 0];
    const dx = [0, 0, -1, 1];
    const q = new Queue();
    let endY = -1;
    let endX = -1;
    
    for (i=0; i<n; i++){
        for (j=0; j<m; j++){
            if (maps[i][j] === 'S'){
                q.push([i,j,0,0]);
                visited[i][j][0] = true;
            }
            if (maps[i][j] === 'E'){
                endY = i;
                endX = j;
            }
        }
    }
    
        while (!q.isEmpty()){
        const [y,x,k,time] = q.pop();
        if (y=== endY && x === endX && k === 1){
            return time;
         }
        
        for (let i=0; i<4; i++){
            let ny = y + dy[i];
            let nx = x + dx[i];
            
            if (!isValidMove(ny, nx, n, m, maps)){
                continue;
            }

            if (maps[ny][nx] === 'L'){
                appendToQueue(ny,nx,1,time, visited, q);
            }else{
                appendToQueue(ny,nx,k,time,visited,q)
            }
            
        }
              
    }
    
    return -1;

}
