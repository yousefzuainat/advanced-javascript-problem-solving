
var arr = [
  { event:"click", time:1 },
  { event:"click", time:2 },
  { event:"scroll", time:3 },
  { event:"scroll", time:4 },
  { event:"click", time:5 }
]

function Compression(arr) {
  let result = []; 

  let currentEvent = arr[0].event;  //اول يفنت   
  let count = 1;                    

  for (let i = 1; i < arr.length; i++) {
    if (arr[i].event === currentEvent) {
      count++;  
    } else {
      result.push({ event: currentEvent, count: count });
      currentEvent = arr[i].event;
      count = 1
    }
  }

  result.push({ event: currentEvent, count: count }); // push the last group

  console.log(result);
}

Compression(arr);
