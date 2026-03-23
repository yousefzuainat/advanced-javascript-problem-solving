function SubArraySum(arr, target) {
    for (let i = 0; i < arr.length; i++) {

        let sum = 0;  //new sum every loop

        for (let j = i; j < arr.length; j++) {

            sum += arr[j]; 

            if (sum === target) {
                return [i, j]; 
            }

            if (sum > target) {
                break; 
            }
        }
    }

    return -1; 
}


console.log(SubArraySum([1,4,20,3,10,5],target=33))