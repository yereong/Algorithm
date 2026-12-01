function solution(genres, plays) {
    // 장르 별로 가장 많이 재생된 노래를 두 개씩 모아 베스트 앨범을 출시
     //속한 노래가 많이 재생된 장르를 먼저 수록합니다.
    //장르 내에서 많이 재생된 노래를 먼저 수록합니다.
    // 장르 내에서 재생 횟수가 같은 노래 중에서는 고유 번호가 낮은 노래를 먼저 수록합니다.
    // 베스트 앨범에 들어갈 노래의 고유 번호를 순서대로 return
    let answer = [];
    let map = new Map(); // 장르별 가장 많이 재생된 노래
    let sumMap = new Map(); // 장르별 재생횟수
    
    //어떤 장르가 가장 많이 들었는지
    for (i=0; i<genres.length; i++){
        if (!sumMap.has(genres[i])){
            sumMap.set(genres[i],plays[i]);
            map.set(genres[i],[[i,plays[i]]]);
        }else{
            sumMap.set(genres[i],sumMap.get(genres[i])+plays[i]);
            map.set(genres[i],[...map.get(genres[i]),[i,plays[i]]]);
        }
    }
    
    
    let sortedGenres = [...sumMap].sort((a,b)=>b[1] - a[1]).map(([key])=>key);
    
    for (i=0; i<sortedGenres.length; i++){
        // 가장높은 두개만 뽑기
        let list = [...map.get(sortedGenres[i])]
        let sortedList= [...list].sort((a,b)=>[b[1]-a[1]]);
        
        for(j=0; j<=1; j++){
            if(sortedList.length < 2 && j === 1){
                break;
            }else{
                answer.push(sortedList[j][0]);
            }
        }

    }
    
    return answer;
    
}