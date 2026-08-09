function isBackpackSafe(weights) {
  // Write your code 
  if(!Array.isArray(weights)){
    return "Invalid"
  }
// let totalKg = 0;
  let total = weights.reduce((acc, current) => acc + current,0)

//   console.log(total);

if(total <= 15){
    return true;
}else{
    return false;
}
}

// console.log(isBackpackSafe([5, 4, 3]));
// console.log(isBackpackSafe([8, 9, 6]));
// console.log(isBackpackSafe([15]));
// console.log(isBackpackSafe("5,4,3"));