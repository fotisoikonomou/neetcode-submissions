class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
 
 
 let start = 0;

 
 let pointer = true;
 let allLow = s.toLowerCase().replace(/[^a-zA-Z0-9]/g, '');
 let len = allLow.length -1;
 console.log(allLow);
 while(start < len && len >0)
 {
    if(allLow[start] !== allLow[len])
    {
        pointer = false;
    }
    start ++;
    len --;
 }

return pointer;

    }
}
