class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums) {
        const dp = Array.from({ length: nums.length }, () => Array(nums.length + 1).fill(-1));
        function lis(i, prev) {
            if (i >= nums.length) return 0;
            if (dp[i][prev + 1] !== -1) return dp[i][prev + 1];
            let take = 0,
                skip = 0;
            if (prev == -1 || nums[i] > nums[prev] ) {
                take = 1 + lis(i + 1, i);
            }
            skip = lis(i + 1, prev);

            dp[i][prev + 1] = Math.max(take, skip);
            return dp[i][prev + 1];
        }
        return lis(0, -1);
    }
}
