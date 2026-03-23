//Trapping Rainwater
//water = min(maxLeft, maxRight) - height[i]
trapWater([0,10,2,1,0,1,3,2,1,2,1]) //9

function trapWater (arr){
    const n = arr.length;
    if (n<=2) return 0 ; //no space to rap water

    let water=0;
    let LeftMax=0;//pointer 1
    let RightMax=0;//pointer 2 العامود
    let left=0;         //index  start
    let right=n-1;      //index  end


    while (left < right) {
        
        if (arr[left] < arr[right]) {
            
            if (arr[left] > LeftMax) {
                LeftMax=arr[left]; //pole height calc
                // إذا شفنا عمود أعلى نحدثه
            } else {
                //calc water trapped
                water+=LeftMax - arr[left]
                // ذا العمود أقل  نخزن ماء
            }

            left++;//-->
        } else {
            
             if (arr[right] > RightMax) {
                RightMax=arr[right]
            } else {
                water+=RightMax-arr[right]
            }

            right--; //<---
        } 

    }
    console.log(water)
}