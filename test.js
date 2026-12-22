function add(a, b) {
  return a + b;
}

const result = add(5, 3);

if (result === 10) {
  console.log("Test passed!");
} else {
  throw new Error("Test failed!");
}
