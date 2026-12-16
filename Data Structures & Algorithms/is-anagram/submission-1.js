class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {


        let firstSorted = s.split('').sort().join('');
        let secondSorted = t.split('').sort().join('');

        return (firstSorted == secondSorted) ? true : false;
    }
}
