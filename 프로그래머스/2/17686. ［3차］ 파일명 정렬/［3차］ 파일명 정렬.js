function solution(files) {
    let list = [];
    for(file of files){
        list.push(splitPart(file));
    }
    list.sort((a,b)=> a[0].toLowerCase().localeCompare(b[0].toLowerCase()) || Number(a[1]) - Number(b[1]))
    
    for (i=0; i<list.length; i++){
        list[i] = list[i].join('');
    }
    return list
}

function splitPart(string){
    let i = 0;
    let list = [];
    let numList=[];
    
    while (!/[0-9]/.test(string[i]) && i<string.length){
        list.push(string[i]);
        i++;
    }
    let head = list.join('');
    
    while (/[0-9]/.test(string[i]) && i<string.length && numList.length < 5){
        numList.push(string[i]);
        i++;
    }
    let num = numList.join('');
    
    return [head,num,string.split('').slice(i,).join('')]
}