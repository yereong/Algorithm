//BFS
class Queue {
    items = [];
    front = 0;
    rear = 0;
    
    push(item){
        this.items.push(item);
        this.rear++;
    }
    
    pop(item){
        return this.items[this.front++];
    }

    isEmpty(){
        return this.front === this.rear
    }
}


function buildTree(info, edges){
    let tree = Array.from({length: info.length}, ()=> []);
    for ([from,to] of edges){
        tree[from].push(to);
    }
    
    return tree;
    
}

function solution(info, edges) {
    let q = new Queue;    
    let tree = buildTree(info,edges);
    let maxSheep = 0;
    
    q.push([0,1,0,new Set()])// 현재지점,양의수,늑대의수,방문한 노드 집합

    //BFS 시작
    while (!q.isEmpty()){
        //큐에서 상태 가져오기
        let [cur, sheep, wolf, visited] = q.pop();
        //최대 양의 수 업데이트
        maxSheep = Math.max(maxSheep,sheep);
        
        //인접노드 방문표시하기
        for (next of tree[cur]) {
            visited.add(next);
        }
        
        //인접노드 확인하기
        for (next of visited) {
            if (info[next]) { // 늑대일때
                if (sheep !== wolf + 1){
                    const newVisited = new Set(visited);
                    newVisited.delete(next);
                    q.push([next, sheep, wolf + 1, newVisited])
                }        
            }else{ //양일때
                const newVisited = new Set(visited);
                newVisited.delete(next);
                q.push([next, sheep + 1, wolf, newVisited])
            }
        }
    }
    return maxSheep;
    
    //모은 양의 수 <= 늑대의수 -> 양을모두 잡아먹음
    // 중간에 잡아먹히지 않게 최대한 많은 수의 양을 모아서 다시 루트로 돌아오기 
}