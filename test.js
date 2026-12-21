function add(a, b) {
  return a + b;
}

const result = add(5, 3);

if (result === 8) {
  console.log("Test passed!");
} else {
  throw new Error("Test failed!");
}
