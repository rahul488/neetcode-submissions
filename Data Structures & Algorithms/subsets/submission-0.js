class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {
        let res = [];

        function dfs(i, ar) {
            if (i >= nums.length) {
                res.push([...ar]);
                return ;
            }
            ar.push(nums[i]);
            dfs(i+1,ar);
            ar.pop();
            dfs(i+1,ar);
        }
        dfs(0, []);
        return res;
    }
}
