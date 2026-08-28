const ncd = (a, b) => {
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
};

console.log(ncd(48, 18)); // 6
console.log(ncd(106, 16)); // 2