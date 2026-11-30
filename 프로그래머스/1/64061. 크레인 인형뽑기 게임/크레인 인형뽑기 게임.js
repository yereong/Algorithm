
function solution(board, moves) {
   
    //빈배열 선언
    let answer=0;
    let l = board.length;
    let stack = Array.from({length: l}, ()=>Array(l).fill(0));
    let head = Array(l).fill(0);
    let x = [];

    //stack 변환
    for (i=0; i< board.length; i++){
        for(j=0; j<board.length; j++){
            if (board[i][j] !== 0){
                stack[j][i] = board[i][j]
                //이러면 앞에서부터 꺼내기
            }else{
                head[j] += 1;
                    

            }
        }
    }

    //moves를 돌면서
    for (i=0; i < moves.length; i++){
        //해당 열의 가장위의것 pop
        let col = moves[i]-1
        let pick = stack[col][head[col]];
        head[col] += 1;
        
        //만약 빈배열의 맨위의값이 가져온애와 같으면
        if(pick === undefined){
            continue;
        }else if(x.length === 0){
            x.push(pick);
        }else if (x[x.length-1] === pick){
             //정답+=2
            answer+=2;
            x.pop();
            
        }else{ //아니라면 빈배열에 넣기  
            x.push(pick);
        }
    }

    return answer;
}