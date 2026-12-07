class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s) {
        //bb bb bb c nn nn nn
        let maxLen = 0,
            res = "";
        for (let i = 0; i < s.length; i++) {
            let oddLen = this.isPalindrome(s, i, i);
            let evenLen = this.isPalindrome(s, i, i + 1);
            let max = Math.max(oddLen, evenLen);
            if (maxLen < max) {
                maxLen = max;
                let strt = i - Math.floor((max - 1) / 2);
                let end = i + Math.floor(max / 2);
                res = s.substring(strt+1, end);
            }
        }
        return res;
    }
    isPalindrome(s, i, j) {
        while (i >= 0 && j < s.length && i <= j) {
            if (s[i] !== s[j]) {
                break;
            }
            i--;
            j++;
        }
        return j - i + 1;
    }
}
