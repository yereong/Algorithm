function solution(skill, skill_trees) {
    //가능한 스킬트리 개수를 return
    let answer = 0;
    let skillList = skill.split('');
    for(item of skill_trees){
       if (isPossible(item, skillList) === true){
           answer ++;
       }  
    }
    return answer;
}

function isPossible(item, skillList){
    let step =0;
     for (i=0; i<item.length; i++){
            console.log(item[i], skillList[step])
            if (item[i] !== skillList[step] && skillList.includes(item[i])){
                return false;
            }else if(item[i] === skillList[step]){
                if(step < skillList.length-1){
                    step ++;
                }
                continue;
            }else{
                continue;
            }
        }
    return true;
}