console.log("数组方法 ");

// 数组创建和基本操作
console.log(" 数组基础 ");
let fruits = ["苹果", "香蕉", "哈密瓜", "梨", "芒果"];
console.log("水果数组:", fruits);
console.log("第一个水果:", fruits[0]);
console.log("数组长度:", fruits.length);
console.log("最后一个水果:", fruits[fruits.length - 1]);

// 常用数组方法
console.log("\n 常用数组方法");

// map: 转换数组
let upperFruits = fruits.map(fruit => fruit.toUpperCase());
console.log("大写水果:", upperFruits);

// filter: 过滤数组
let longFruits = fruits.filter(fruit => fruit.length > 1);
console.log("长度>1的水果:", longFruits);

// find: 查找元素
let foundFruit = fruits.find(fruit => fruit.includes("葡"));
console.log("包含'葡'的水果:", foundFruit);

// some/every: 条件判断
let hasApple = fruits.some(fruit => fruit === "苹果");
let allHaveTwoChars = fruits.every(fruit => fruit.length >= 2);
console.log("有苹果吗?", hasApple);
console.log("都至少2个字吗?", allHaveTwoChars);

// reduce 练习
console.log("\n reduce 练习");
let numbers = [1, 2, 3, 4, 5];

let total = numbers.reduce((sum, num) => sum + num, 0);
console.log("数组:", numbers, "总和:", total);

let product = numbers.reduce((result, num) => result * num, 1);
console.log("数组:", numbers, "乘积:", product);

// sort 练习
console.log("\nsort 练习");
let scores = [85, 92, 78, 95, 88];

// 升序排序
let ascScores = [...scores].sort((a, b) => a - b);// [...scores] 相当于创建了一个新数组，包含 scores 的所有元素
console.log("升序:", ascScores);

// 降序排序
let descScores = [...scores].sort((a, b) => b - a);
console.log("降序:", descScores);

// 综合练习
console.log("\n综合练习 ");
let products = [
  { name: "笔记本", price: 4999, category: "电子" },
  { name: "鼠标", price: 89, category: "电子" },
  { name: "水杯", price: 25, category: "生活" },
  { name: "书", price: 45, category: "学习" },
  { name: "键盘", price: 199, category: "电子" }
];

// 找出电子类产品，按价格升序，只显示名称
let result = products
  .filter(p => p.category === "电子")
  .sort((a, b) => a.price - b.price)
  .map(p => `${p.name} (¥${p.price})`);

console.log("电子类产品(价格升序):", result);