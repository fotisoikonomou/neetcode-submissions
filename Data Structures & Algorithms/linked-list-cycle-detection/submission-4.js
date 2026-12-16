/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {boolean}
     */
    hasCycle(head) {
let lagos = head;
let xelwna = head;

while(lagos && lagos.next){
 lagos = lagos.next.next;
 xelwna = xelwna.next;

 if(lagos == xelwna)
 {
    return true;
 }
 
}

return false;
      



    }
}
