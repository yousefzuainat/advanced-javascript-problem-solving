function detectCycle(arr) {
  const visited = new Set();
  let index = 0;

  while (index >= 0 && index < arr.length) {
    if (visited.has(index)) return true;
    visited.add(index);
    index += arr[index];
  }

  return false;
}

console.log(detectCycle([2, -1, 1, 2, 2])); // true
console.log(detectCycle([1, 2, 3]));         // false
console.log(detectCycle([3, 1, 2]));         // true
