function solution(n) {
    let dp = [1,1];
    for(i=2; i<n+1; i++){
        dp.push((dp[i-1]+dp[i-2])%1000000007)
    }

    return dp[n]
}
