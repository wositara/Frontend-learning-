console.log("运算符与流程控制")

//比较运算符
console.log("比较运算符")
let a = 5;
let b = "5";
console.log(`${a} == "${b}":`,a == b);
console.log(`${a} === "${b}":`, a === b);
console.log(`${a} != "${b}":`, a != b);  
console.log(`${a} !== "${b}":`, a !== b);

//逻辑运算符
let age = 19;
let hasTicket = true;
let isAdult = age >= 18;
console.log(`年龄${age}，是否成人: ${isAdult}`);
console.log(`能考驾照吗: ${isAdult && hasTicket ? '可以' : '不可以'}`);

//if-else
console.log("\nif-else");
function getScoreLevel(score) {
  if (score >= 90) {
    return "优秀";
  } else if (score >= 80) {
    return "良好";
  } else if (score >= 60) {
    return "及格";
  } else {
    return "不及格";
  }
}
console.log("85分:", getScoreLevel(85));
console.log("55分:", getScoreLevel(55));
console.log("92分:", getScoreLevel(92));

//switch-case
console.log("\n2.4 switch-case");
function getDayInfo(day) {
  switch(day) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
      return "工作日";
    case 6:
    case 7:
      return "周末";
    default:
      return "无效输入";
  }
}
console.log("星期3:", getDayInfo(3));
console.log("星期6:", getDayInfo(6));
console.log("星期9:", getDayInfo(9));

//三元运算符
console.log("\n三元运算符");
let temperature = 28;
let weather = temperature > 30 ? "炎热" : 
              temperature > 20 ? "温暖" : "凉爽";
console.log(`今天温度${temperature}℃，天气${weather}`);

