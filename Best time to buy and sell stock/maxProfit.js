var maxProfit = function(prices) {
    let maxprof=0;
    let minval=Infinity;
    for (let i = 0; i < prices.length; i++) {
        
        minval=Math.min(minval,prices[i])
        maxprof=Math.max(maxprof,prices[i]-minval)
        
    }
    return maxprof;
};