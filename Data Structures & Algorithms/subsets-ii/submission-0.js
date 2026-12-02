class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsetsWithDup(nums) {
       nums.sort((a,b) => a-b);
       let res=[];

       function dfs(i,ar){
            res.push([...ar]);
            for(let j=i;j<nums.length;j++){
                if(j > i && nums[j] === nums[j-1]) continue;
                ar.push(nums[j]);
                dfs(j+1,ar);
                ar.pop();
            }

       }
       dfs(0,[]);
       return res;
    }
}
