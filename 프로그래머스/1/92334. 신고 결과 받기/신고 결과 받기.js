//처리 결과 메일을 받은 횟수 return

function solution(id_list, report, k) {
    
    let reportMap = new Map();
    let reportedMap = new Map();
    
    let isReported = Array(id_list.length).fill(false);
    let answer = Array(id_list.length).fill(0);
    
    for (i=0; i<report.length; i++){
        let item = report[i].split(' ');
        let sender = item[0];
        let reciver = item[1];
        
        //각 유저가 누구를 신고했는지 (동일한 유저에 대한 신고 횟수는 1회로 처리)
        if (!reportMap.has(sender)){
            reportMap.set(sender,[reciver])
            if ( !reportedMap.has(reciver)){
                    reportedMap.set(reciver,1);
                }else{
                    reportedMap.set(reciver, reportedMap.get(reciver)+1);
                }

        }else{
            if (reportMap.get(sender).includes(reciver)){
                continue;
            }else{
                reportMap.set(sender, [...reportMap.get(sender),reciver]);
                if ( !reportedMap.has(reciver)){
                    reportedMap.set(reciver,1);
                }else{
                    reportedMap.set(reciver, reportedMap.get(reciver)+1);
                }
            }
        }
    }
    
    // -> 누가 누구를 신고했는지에대한 표, 각 유저가 몇번 신고받았는지에 대한 표가 나옴

    
    // k번 이상 신고받은 유저를 확인
    for ( [id, cnt] of reportedMap){
        if (cnt >= k){     // 각 유저별로 k번 이상 신고받은 유저가있으면 true

            isReported[id_list.indexOf(id)] = true;
        }
    }
    
    
    
    for ( [id,val] of reportMap){
        for (i=0; i<val.length; i++){
            if(isReported[id_list.indexOf(val[i])] === true){
                answer[id_list.indexOf(id)] += 1;
            }
        }
    }
    
    return answer;
}