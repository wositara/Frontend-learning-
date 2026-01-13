console.log("循环语句");

//for循环
console.log("for 循环");
console.log("1-10的数字:");
for (let i = 1; i <= 10; i++) {
  process.stdout.write(i + " ");
}
console.log("\n");

//while循环
console.log("while循环");
let sum = 0;
let j = 1;
while (j <= 100) {
  sum += j;
  j++;
}
console.log("1-100的和:", sum);

