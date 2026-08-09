function calculateStorageCost(gbUsed) {
  // Write your code here…
  if(typeof gbUsed !== "number" || gbUsed < 0) {
    return "Invalid";
  }

let freeGb = 5;
let result = gbUsed - freeGb;
let solidGb = Math.ceil(result)
let rate = 20;

if(solidGb > 0) {
    let totalCost = solidGb * rate;
    return totalCost;
}else{
    return 0
}


}

// console.log(calculateStorageCost(3));
// console.log(calculateStorageCost(5));
// console.log(calculateStorageCost(6));
// console.log(calculateStorageCost(8.5));
// console.log(calculateStorageCost(-2));
// console.log(calculateStorageCost("5"));





// other version 
function calculateStorageCost2(gbUsed) {
if(typeof gbUsed !== "number" || gbUsed < 0) {
    return "Invalid";
}

if(gbUsed <= 5) {
    return 0
}

const extraGb = gbUsed - 5;
const chargedGb = Math.ceil(extraGb);


return chargedGb * 20;
}

// console.log(calculateStorageCost2(3));
// console.log(calculateStorageCost2(5));
// console.log(calculateStorageCost2(6));
// console.log(calculateStorageCost2(8.5));
// console.log(calculateStorageCost2(-2));
// console.log(calculateStorageCost2("5"));
