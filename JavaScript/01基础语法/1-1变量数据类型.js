console.log("========== 变量与数据类型 ==========");

// 变量声明
console.log("--- 变量声明 ---");
let userName = "sitara";         // 字符串
const userAge = 19;            // 数字，常量
var isStudent = true;          // 布尔，var旧写法
console.log("姓名:", userName, "年龄:", userAge, "是否学生:", isStudent);

// 数据类型检测
console.log("\n--- 数据类型检测 ---");
console.log("userName 类型:", typeof userName);      // string
console.log("userAge 类型:", typeof userAge);        // number
console.log("isStudent 类型:", typeof isStudent);    // boolean
console.log("null 类型:", typeof null);              // object
console.log("undefined 类型:", typeof undefined);    // undefined

// 类型转换
console.log("\n--- 类型转换 ---");
let strNum = "123";
let numFromStr = Number(strNum);
console.log("字符串转数字:", strNum, "→", numFromStr, "类型:", typeof numFromStr);

let num = 456;
let strFromNum = String(num);
console.log("数字转字符串:", num, "→", strFromNum, "类型:", typeof strFromNum);

// 字符串
console.log("\n--- 模板字符串 ---");
let message = `我叫${userName}，今年${userAge}岁，${isStudent ? '是学生' : '不是学生'}`;
console.log(message);

// 计算圆的面积
console.log("\n--- 计算圆的面积 ---");
const PI = 3.14159;
let radius = 5;
let area = PI * radius * radius;
console.log(`半径为 ${radius} 的圆，面积是 ${area.toFixed(2)}`);