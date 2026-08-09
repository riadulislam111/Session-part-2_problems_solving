/* এই ফাংশনের সব বাগ খুঁজে ঠিক করো — নাম পরিবর্তন করবে না */
function averageOrderValue(orders) {
  if (!Array.isArray(orders)) {
    return "Invalid";
  }
  if (orders.length === 0 || !orders.every(item => typeof item === "number" && !isNaN(item))) {
    return "Invalid";
  }

  let total = 0;
  for (let order of orders) {
    total += order;
  }
  return total / orders.length;
}

// console.log(averageOrderValue([200, 400, 300, 100]));
// console.log(averageOrderValue([50, 50]));
// console.log(averageOrderValue([]));
// console.log(averageOrderValue("orders"));
// console.log(averageOrderValue([200, "400", 300]));