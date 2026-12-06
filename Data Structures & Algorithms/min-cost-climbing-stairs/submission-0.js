class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost) {
        const dp = Array(cost.length).fill(0);
        function calCost(i) {
            if (i >= cost.length) return 0;
            if(dp[i]) return dp[i];
            let a = cost[i] + calCost(i + 1);
            let b = cost[i] + calCost(i + 2);

            dp[i] = Math.min(a, b);
            return dp[i]
        }
        return Math.min(calCost(0), calCost(1));
    }
}
