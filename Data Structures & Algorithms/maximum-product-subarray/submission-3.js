class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums) {
        let n = nums.length;
        let dp = Array(n).fill(0);
        dp[0] = nums[0];
        let max = dp[0];
        for (let i = 1; i < n; i++) {
            dp[i] = (dp[i - 1] === 0 ? 1 : dp[i-1]) * nums[i];
            max = Math.max(max, dp[i],nums[i]);
        }
        dp = Array(n).fill(0);
        dp[n - 1] = nums[n - 1];
        max = Math.max(dp[n - 1], max);
        for (let i = n - 2; i >= 0; i--) {
            dp[i] = (dp[i + 1] === 0 ? 1 : dp[i + 1]) * nums[i];
            max = Math.max(max, dp[i],nums[i]);
        }
        return max;
    }
}
