function solution(enroll, referral, seller, amount) {
    
    //추천인 10% 떼주고 나머지는 내가
    //10% 를 계산할 때에는 원 단위에서 절사하며, 10%를 계산한 금액이 1 원 미만인 경우에는 이득을 분배하지 않고 자신이 모두 가집니다.
    // 각 판매원이 득한 이익금을 나열한 배열을 return
    let answer = [];
    
    let parent = {};
    for (i=0; i<enroll.length; i++){
        parent[enroll[i]] = referral[i];
    }
    
    
    let total = {};
    
    for(i=0; i<enroll.length; i++){
        total[enroll[i]] = 0;
    }
    //console.log(total);
    
    for (i=0; i<seller.length; i++){
        let name = seller[i];
        let money = amount[i] * 100;
        
        while (parent[name]){
            //10퍼 절삭했는데 1원 미만이면 다가지기
            if (money * 0.1 < 1){
                total[name] += money;
                break;
            }else{ //10퍼 절삭했는데 1원 이상이면 나는 90퍼갖고 부모에게 10퍼 절삭한거 넘겨주기
                total[name] += (money - Math.floor(money * 0.1));
                name = parent[name];
                money = Math.floor(money * 0.1);  
                

            }
        
        }
    }
    
    
    
    //console.log(total);
    
    for (i=0; i<enroll.length; i++){
        answer.push(total[enroll[i]]);
    }
    
    return answer;
}


