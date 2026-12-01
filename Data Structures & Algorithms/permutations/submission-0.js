class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        let res = [];
        let n = nums.length;
        function dfs(idx) {
            if (idx === n) {
                res.push([...nums]);
                return;
            }
            for (let i = idx; i < n; i++) {
                [nums[idx], nums[i]] = [nums[i], nums[idx]];
                dfs(idx + 1);
                [nums[idx], nums[i]] = [nums[i], nums[idx]];
            }
        }

        dfs(0, []);
        return res;
    }
}
