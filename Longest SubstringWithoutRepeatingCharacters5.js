function longestUniqueSubarray(arr) {
    let set = new Set(); //يخزن بدون تكرار

    let left = 0;
    let right = 0;

    let maxLength = 0;
    let result = [];

    while (right < arr.length) {

        let val = arr[right];

        if (!set.has(val)) { //يفحص هل موجود 
            set.add(val);

            if (set.size > maxLength) {
                maxLength = set.size;
                result = arr.slice(left, right + 1); //  جزء من المصفوفة
            }

            right++;
        } else {
            set.delete(arr[left]);
            left++;
        }
    }

    return result;
}

console.log(longestUniqueSubarray([1,2,3,1,2,3,4,5]));