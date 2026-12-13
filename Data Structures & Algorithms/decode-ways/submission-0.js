class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s) {
        const dp = Array(s.length).fill(-1);
        function decode(i) {
            if (s[i] === "0") return 0;
            if (i >= s.length) return 1;
            if (dp[i] !== -1) return dp[i];

            let count = 0;

            count += decode(i + 1);

            if (i + 1 < s.length) {
                if (s[i] + s[i + 1] <= 26) count += decode(i + 2);
            }
            dp[i] = count;
            return dp[i];
        }
        return decode(0);
    }
}
