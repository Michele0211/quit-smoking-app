// const name = '松本';
// const age = 27;

// // 従来の方法
// const message1 = "私の名前は" + name + "です。年齢は" + age + "です。";
// // テンプレート文字列を使う
// const message2 = `私の名前は${name}です。年齢は${age}歳です。`;

// アロー関数
// const greet = (name) => `こんにちは ${name}さん！`;
// const sum = (a, b) => ({
//     hoge1: a + b,
//     hoge2: a - b,
// })
 

// // 従来の関数
// function greet(name) {
//   return "こんにちは、" + name + "さん！";
// }

// 分割代入
// const myProfile = {
//     name: '松本',
//     age: 27
// };

// const message1 = `私の名前は${myProfile.name}です。年齢は${myProfile.age}歳です。`;

// const {name, age} = myProfile;
// const message2 = `私の名前は${name}です。年齢は${age}歳です。`;

// 配列の分割代入
// const myProfile = ['松本', 27];
// const message3 = `私の名前は${myProfile[0]}です。年齢は${myProfile[1]}歳です。`;

// const [name, age] = myProfile;
// const message4 = `私の名前は${name}です。年齢は${age}歳です!`;

// デフォルト値
// const sayHello = (name = '名無し') => console.log(`こんにちは、${name}さん！`);
// sayHello();

// const myProfile = {
//     name: '松本',
// };

// const {name, age = "xx"} = myProfile;
// console.log(name, age);
// const message5 = `私の名前は${name}です。年齢は${age}歳です。`;


// オブジェクトの省略記法
// const name = '松本';
// const age = 27;

// const myProfile = {name, age};


// console.log(myProfile);

// スプレッド構文
// 配列の展開
// const arry1 = [1, 2, 3];
// console.log(arry1);
// console.log(...arry1);

// const sumFunc = (num1, num2, num3) => console.log(num1 + num2 + num3);
// sumFunc(arry1[0], arry1[1], arry1[2]);
// sumFunc(...arry1);

// まとめる
// const arry1 = [1, 2, 3, 4, 5];
// const [num1, num2, ...arry2] = arry1;
// console.log(num1, num2, arry2);

// 配列のコピー、結合
// const arry4 = [10, 20];
// const arry5 = [30, 40];

// const arry6 = [...arry4, ...arry5];
// console.log(arry6);


const nameArr = ['松本', '山田', '田中'];
// for (let index = 0; index < nameArr.length; index++) {
//     console.log(nameArr[index]);
// }

// nameArr.map((name, index) => {
//     console.log(`${index + 1}番目は${name}です。`);
// });

// const numArr = [1, 2, 3, 4, 5];
// const newNumArr = numArr.filter((num) => {
//     return num % 2 === 1;
// });
// console.log(newNumArr);

// const newNameArr = nameArr.map((name) => {
//     if (name === '松本') {
//         return name;
//     } else {
//         return `${name}さん`;
//     }
// });
// console.log(newNameArr);

// 三項演算子
// ある条件　？　　条件がTRUEのとき　：　条件がFALSEのとき
// const Val1 = 1 > 0 ? "Trueです" : "Falseです";
// console.log(Val1);

// const num = "1300";
// console.log(num.toLocaleString());

// const formattedNum = typeof num === 'number' ? num.toLocaleString() : '数値を入力してください';
// console.log(formattedNum);

// const checkSum = (num1, num2) => {
//     return num1 + num2 > 100 ? "100より大きいです" : "100より小さいです";
// }

// console.log(checkSum(100, 100));

const val = {};
if (val) {
    console.log("valはtruthyです");
} else {
    console.log("valはfalsyです");
}

const flag1 = true;
const flag2 = false;
if (flag1 && flag2) {
    console.log("flag1とflag2はtrueです");
} else {
    console.log("flag1かflag2はfalseです");
}

if (flag1 || flag2) {
    console.log("flag1かflag2はtrueです");
} else {
    console.log("flag1とflag2はfalseです");
}


// HTMLに表示
const output = document.getElementById('output');
// output.textContent = JSON.stringify(sum(1, 3));
// output.textContent = message4;

// 開発者ツールにも出す（確認用）
// console.log(sum(1, 3));
// console.log(sayHello('松本'));


