

function reconstructQueue(people) {

  people.sort((a, b) => {
    if (b.height !== a.height) return b.height - a.height; 
    return a.inFront - b.inFront;                          
  });

  const result = [];
  for (let person of people) {
    result.splice(person.inFront, 0, person);
  }

  return result;
}


const people = [
  { height: 7, inFront: 0 },
  { height: 4, inFront: 4 },
  { height: 7, inFront: 1 },
  { height: 5, inFront: 0 },
  { height: 6, inFront: 1 },
  { height: 5, inFront: 2 },
];

const queue = reconstructQueue(people);

console.log("الطابور الصحيح:");
queue.forEach((p, i) => {
  console.log(`  موضع ${i}: height=${p.height}, inFront=${p.inFront}`);
});


