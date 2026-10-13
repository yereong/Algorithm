function solution(record) {
    let idNick = new Map();
    let answer = [];
    let list = [];
    for( item of record){
       let [action,id,nickname] = item.split(' ');
        if (action === 'Enter' || action === 'Change'){
          idNick.set(id,nickname);
        }
        list.push([action,id,nickname]);
    }
    for( item of list){
       let [action,id,nickname] = item;
        if (action === 'Enter'){
            answer.push(`${idNick.get(id)}님이 들어왔습니다.`)
        }else if ( action === 'Leave'){
            answer.push(`${idNick.get(id)}님이 나갔습니다.`)
        }else{
            continue;
        }
    }
    return answer;
}

// 가상의 닉네임
// 닉네임을 변경할 때는 기존에 채팅방에 출력되어 있던 메시지의 닉네임도 전부 변경된다.
//모든 기록이 처리된 후, 최종적으로 방을 개설한 사람이 보게 되는 메시지를 문자열 배열 형태로 return

