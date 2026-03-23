

function minWindowSubarray(arr, target) {
  const targetMap = {};
  for (let num of target) {
    targetMap[num] = (targetMap[num] || 0) + 1;
  }
  
  const windowMap = {};       
  let left = 0;               
  let formed = 0;             
  const required = Object.keys(targetMap).length; 
  let minLen = Infinity;      
  let minStart = 0;           

  for (let right = 0; right < arr.length; right++) {
    const num = arr[right];

    windowMap[num] = (windowMap[num] || 0) + 1;

    if (targetMap[num] !== undefined && windowMap[num] === targetMap[num]) {
      formed++; 
    }

    while (formed === required) {
      const windowSize = right - left + 1;
      if (windowSize < minLen) {
        minLen = windowSize;
        minStart = left;
      }

      const leftNum = arr[left];
      windowMap[leftNum]--;

      if (targetMap[leftNum] !== undefined && windowMap[leftNum] < targetMap[leftNum]) {
        formed--; // ❌ عنصر نقص، يجب التوسيع مجددًا
      }

      left++; // حرّك المؤشر الأيسر
    }
  }

  // ✅ خطوة 5: إرجاع النتيجة
  if (minLen === Infinity) return []; // لا توجد نافذة صالحة
  return arr.slice(minStart, minStart + minLen);
}

// =================== TEST ===================

const arr = [1, 2, 2, 3, 1, 2, 3];
const target = [1, 2, 3];

console.log("المصفوفة:", arr);
console.log("الـ Target:", target);
console.log("أصغر Subarray:", minWindowSubarray(arr, target));
// ✅ المتوقع: [2, 3, 1] أو [1, 2, 3] (آخر 3 عناصر)

// اختبار 2: target غير موجود بالكامل
const arr2 = [1, 2, 2];
const target2 = [1, 2, 3];
console.log("\nالمصفوفة:", arr2);
console.log("الـ Target:", target2);
console.log("أصغر Subarray:", minWindowSubarray(arr2, target2));
// ✅ المتوقع: [] (لا يوجد 3 في المصفوفة)

// اختبار 3
const arr3 = [3, 1, 2];
const target3 = [1, 3];
console.log("\nالمصفوفة:", arr3);
console.log("الـ Target:", target3);
console.log("أصغر Subarray:", minWindowSubarray(arr3, target3));
// ✅ المتوقع: [3, 1]
