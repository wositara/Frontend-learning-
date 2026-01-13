console.log("函数 ");

// 函数声明三种方式
console.log("函数声明方式");

// 函数声明
function add(a, b) {
  return a + b;
}

// 函数表达式
const multiply = function(a, b) {
  return a * b;
};

// 箭头函数
const divide = (a, b) => a / b;

console.log("5 + 3 =", add(5, 3));
console.log("5 * 3 =", multiply(5, 3));
console.log("6 / 3 =", divide(6, 3));

// 参数默认值
console.log("\n参数默认值 ");
function createUser(name = "匿名用户", age = 18) {
  return {
    name: name,
    age: age,
    id: Date.now()  // 简单生成一个ID
  };
}
console.log("默认用户:", createUser());
console.log("指定用户:", createUser("sitara", 25));

// 剩余参数
console.log("\n剩余参数 ");
function sumAll(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
console.log("求和:", sumAll(1, 2, 3, 4, 5));
console.log("求和:", sumAll(10, 20, 30));

// 回调函数
console.log("\n回调函数");
function processNumbers(numbers, processor) {
  return numbers.map(processor);
}

let nums = [1, 2, 3, 4, 5];
let doubled = processNumbers(nums, x => x * 2);
let squared = processNumbers(nums, x => x * x);
console.log("原数组:", nums);
console.log("加倍后:", doubled);
console.log("平方后:", squared);

// 闭包
console.log("\n闭包");
function createCounter() {
  let count = 0;
  return {
    increment: function() {
      count++;
      console.log("计数:", count);
    },
    reset: function() {
      count = 0;
      console.log("重置为0");
    }
  };
}

let counter = createCounter();
counter.increment();  // 计数: 1
counter.increment();  // 计数: 2
counter.reset();      // 重置为0
counter.increment();  // 计数: 1