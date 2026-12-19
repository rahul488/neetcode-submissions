class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums, target) {
        const dp = {};
        function dfs(i, sum) {
            const key = i + "-" + sum;

            if (key in dp) return dp[key];
            if (i >= nums.length && sum === target) return 1;
            if (i >= nums.length) return 0;

            dp[key] = dfs(i + 1, nums[i] + sum) + dfs(i + 1, sum - nums[i]);
            return dp[key];
        }
        return dfs(0, 0);
    }
}
