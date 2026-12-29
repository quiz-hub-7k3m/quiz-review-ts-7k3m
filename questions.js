const QUESTIONS = [
 {
  "type": "single",
  "category": "基础类型",
  "question": "下列哪一个是 TypeScript 的原始基础类型？",
  "options": [
   {
    "value": "A",
    "text": "number"
   },
   {
    "value": "B",
    "text": "Number"
   },
   {
    "value": "C",
    "text": "Object"
   },
   {
    "value": "D",
    "text": "Array"
   }
  ],
  "answer": "A",
  "explain": "number 是原始基础类型；Number、Object、Array 是包装或引用类型，不属于原始类型。",
  "id": "1"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "声明变量 let flag: boolean;，下面赋值正确的是？",
  "options": [
   {
    "value": "A",
    "text": "flag = 1"
   },
   {
    "value": "B",
    "text": "flag = \"true\""
   },
   {
    "value": "C",
    "text": "flag = false"
   },
   {
    "value": "D",
    "text": "flag = null"
   }
  ],
  "answer": "C",
  "explain": "flag 声明为 boolean，只能赋 true 或 false；1、\"true\"、null 都不匹配 boolean。",
  "id": "2"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "关于 null 和 undefined，说法正确的是？",
  "options": [
   {
    "value": "A",
    "text": "二者完全相同"
   },
   {
    "value": "B",
    "text": "undefined 表示未定义，null 表示空对象引用"
   },
   {
    "value": "C",
    "text": "null 是字符串"
   },
   {
    "value": "D",
    "text": "undefined 只能赋值给 any"
   }
  ],
  "answer": "B",
  "explain": "undefined 表示未定义，null 表示空对象引用，二者并不相同。",
  "id": "3"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "let x: undefined = undefined; 在默认配置下，该写法",
  "options": [
   {
    "value": "A",
    "text": "语法错误"
   },
   {
    "value": "B",
    "text": "合法"
   },
   {
    "value": "C",
    "text": "必须开启 strict"
   },
   {
    "value": "D",
    "text": "只能在函数内写"
   }
  ],
  "answer": "B",
  "explain": "let x: undefined = undefined 在默认配置下合法，不会报错。",
  "id": "4"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "any 类型的主要特点是？",
  "options": [
   {
    "value": "A",
    "text": "完全禁止赋值"
   },
   {
    "value": "B",
    "text": "可以赋值给任意类型，也可接收任意类型"
   },
   {
    "value": "C",
    "text": "只能存数字"
   },
   {
    "value": "D",
    "text": "编译后自动删除"
   }
  ],
  "answer": "B",
  "explain": "any 可以赋值给任意类型，也可接收任意类型，会绕过类型检查。",
  "id": "5"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "unknown 与 any 的区别是？",
  "options": [
   {
    "value": "A",
    "text": "unknown 更安全，使用前通常需要收窄类型"
   },
   {
    "value": "B",
    "text": "unknown 就是 any 的别名"
   },
   {
    "value": "C",
    "text": "any 不能赋值给别的类型"
   },
   {
    "value": "D",
    "text": "unknown 可以直接调用任意方法"
   }
  ],
  "answer": "A",
  "explain": "unknown 更安全，使用前通常需要收窄类型；any 会放弃检查，unknown 不能直接调用任意方法。",
  "id": "6"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "表示 “没有返回值” 的函数，返回值类型应写为？",
  "options": [
   {
    "value": "A",
    "text": "null"
   },
   {
    "value": "B",
    "text": "void"
   },
   {
    "value": "C",
    "text": "never"
   },
   {
    "value": "D",
    "text": "undefined 且必须写"
   }
  ],
  "answer": "B",
  "explain": "没有返回值的函数，返回值类型应写为 void。",
  "id": "7"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "never 类型适合表示？",
  "options": [
   {
    "value": "A",
    "text": "普通字符串"
   },
   {
    "value": "B",
    "text": "永远不会正常结束的函数返回值"
   },
   {
    "value": "C",
    "text": "可选属性"
   },
   {
    "value": "D",
    "text": "数字数组"
   }
  ],
  "answer": "B",
  "explain": "never 适合表示永远不会正常结束的函数返回值。",
  "id": "8"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "字符串数组的正确写法是？",
  "options": [
   {
    "value": "A",
    "text": "string[]"
   },
   {
    "value": "B",
    "text": "[string]"
   },
   {
    "value": "C",
    "text": "array<string> 是唯一写法"
   },
   {
    "value": "D",
    "text": "string{}"
   }
  ],
  "answer": "A",
  "explain": "字符串数组的正确写法是 string[]。",
  "id": "9"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "元组 [string, number] 的含义是？",
  "options": [
   {
    "value": "A",
    "text": "任意长度数组"
   },
   {
    "value": "B",
    "text": "固定长度、第 1 项字符串、第 2 项数字"
   },
   {
    "value": "C",
    "text": "对象类型"
   },
   {
    "value": "D",
    "text": "联合类型"
   }
  ],
  "answer": "B",
  "explain": "元组 [string, number] 表示固定长度，第 1 项是字符串、第 2 项是数字。",
  "id": "10"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "type Status = \"a\" | \"b\"; 属于？",
  "options": [
   {
    "value": "A",
    "text": "枚举类型"
   },
   {
    "value": "B",
    "text": "字符串字面量联合类型"
   },
   {
    "value": "C",
    "text": "元组"
   },
   {
    "value": "D",
    "text": "交叉类型"
   }
  ],
  "answer": "B",
  "explain": "type Status = \"a\" | \"b\" 属于字符串字面量联合类型。",
  "id": "11"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "let id: number | string; 表示？",
  "options": [
   {
    "value": "A",
    "text": "id 必须同时是数字和字符串"
   },
   {
    "value": "B",
    "text": "id 可以是数字或字符串"
   },
   {
    "value": "C",
    "text": "id 是数组"
   },
   {
    "value": "D",
    "text": "id 类型错误"
   }
  ],
  "answer": "B",
  "explain": "number | string 表示 id 可以是数字或字符串。",
  "id": "12"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "symbol 类型通常用于？",
  "options": [
   {
    "value": "A",
    "text": "大整数"
   },
   {
    "value": "B",
    "text": "创建唯一的标识值"
   },
   {
    "value": "C",
    "text": "布尔判断"
   },
   {
    "value": "D",
    "text": "替代字符串全部场景"
   }
  ],
  "answer": "B",
  "explain": "symbol 类型通常用于创建唯一的标识值。",
  "id": "13"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "bigint 用于表示？",
  "options": [
   {
    "value": "A",
    "text": "超大整数"
   },
   {
    "value": "B",
    "text": "小数"
   },
   {
    "value": "C",
    "text": "对象"
   },
   {
    "value": "D",
    "text": "函数"
   }
  ],
  "answer": "A",
  "explain": "bigint 用于表示超大整数。",
  "id": "14"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "定义可选属性 name，正确写法是？",
  "options": [
   {
    "value": "A",
    "text": "name: string"
   },
   {
    "value": "B",
    "text": "? name: string"
   },
   {
    "value": "C",
    "text": "name?: string"
   },
   {
    "value": "D",
    "text": "name = string"
   }
  ],
  "answer": "C",
  "explain": "可选属性写法是 name?: string，问号跟在属性名后。",
  "id": "15"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "只读属性在接口中的关键字是？",
  "options": [
   {
    "value": "A",
    "text": "static"
   },
   {
    "value": "B",
    "text": "const"
   },
   {
    "value": "C",
    "text": "final"
   },
   {
    "value": "D",
    "text": "readonly"
   }
  ],
  "answer": "D",
  "explain": "接口中只读属性使用的关键字是 readonly。",
  "id": "16"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "把变量断言为字符串，正确语法是？",
  "options": [
   {
    "value": "A",
    "text": "string(value) 一定是类型断言"
   },
   {
    "value": "B",
    "text": "@string value"
   },
   {
    "value": "C",
    "text": "value: string ="
   },
   {
    "value": "D",
    "text": "<string>value（或 value as string）"
   }
  ],
  "answer": "D",
  "explain": "类型断言写法为 <string>value 或 value as string。",
  "id": "17"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "enum Color { Red, Green } 默认情况下，Red 的值是？",
  "options": [
   {
    "value": "A",
    "text": "\"Red\""
   },
   {
    "value": "B",
    "text": "1"
   },
   {
    "value": "C",
    "text": "0"
   },
   {
    "value": "D",
    "text": "undefined"
   }
  ],
  "answer": "C",
  "explain": "数字枚举默认从 0 开始递增，所以 Red 的值为 0。",
  "id": "18"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "交叉类型 A & B 表示？",
  "options": [
   {
    "value": "A",
    "text": "同时满足 A 和 B 的结构"
   },
   {
    "value": "B",
    "text": "A 或 B"
   },
   {
    "value": "C",
    "text": "A 继承 B 的值"
   },
   {
    "value": "D",
    "text": "取反"
   }
  ],
  "answer": "A",
  "explain": "交叉类型 A & B 表示同时满足 A 和 B 的结构。",
  "id": "19"
 },
 {
  "type": "single",
  "category": "基础类型",
  "question": "在严格模式下，未明确赋值且没有默认值的变量默认会？",
  "options": [
   {
    "value": "A",
    "text": "自动为 any 不报错"
   },
   {
    "value": "B",
    "text": "可能触发 “使用前未赋值” 检查"
   },
   {
    "value": "C",
    "text": "自动为 0"
   },
   {
    "value": "D",
    "text": "自动为 null"
   }
  ],
  "answer": "B",
  "explain": "严格模式下，未明确赋值且没有默认值的变量可能触发“使用前未赋值”检查。",
  "id": "20"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "下列函数声明写法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "function add(a, b) -> number {}"
   },
   {
    "value": "B",
    "text": "function add(a: number, b: number): number {}"
   },
   {
    "value": "C",
    "text": "function add(a: number, b: number) => number {}"
   },
   {
    "value": "D",
    "text": "function add(number a, number b) {}"
   }
  ],
  "answer": "B",
  "explain": "函数参数和返回值都要标注类型：function add(a: number, b: number): number。",
  "id": "21"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "关于函数的可选参数，下列说法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "可选参数必须写在必选参数前面"
   },
   {
    "value": "B",
    "text": "可选参数默认值是空字符串"
   },
   {
    "value": "C",
    "text": "一个函数最多只能有一个可选参数"
   },
   {
    "value": "D",
    "text": "可选参数使用 ? 标记，通常放在参数名后"
   }
  ],
  "answer": "D",
  "explain": "可选参数使用 ? 标记，通常放在参数名后；可选参数不能放在必选参数之前。",
  "id": "22"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "函数参数设置默认值后，该参数（ ）",
  "options": [
   {
    "value": "A",
    "text": "调用时不传也可以，类型会自动包含默认值对应类型"
   },
   {
    "value": "B",
    "text": "仍然必须显式传入"
   },
   {
    "value": "C",
    "text": "会变成 never 类型"
   },
   {
    "value": "D",
    "text": "不能再传入其他值"
   }
  ],
  "answer": "A",
  "explain": "参数设置默认值后，调用时可以不传，类型会自动包含默认值对应的类型。",
  "id": "23"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "收集任意多个数字参数的剩余参数，正确写法是（ ）",
  "options": [
   {
    "value": "A",
    "text": "...nums: number"
   },
   {
    "value": "B",
    "text": "nums: ...number[]"
   },
   {
    "value": "C",
    "text": "...nums: number[]"
   },
   {
    "value": "D",
    "text": "...nums: [number]"
   }
  ],
  "answer": "C",
  "explain": "收集任意多个数字参数的剩余参数写法是 ...nums: number[]。",
  "id": "24"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "表示 “接收一个数字、返回字符串” 的函数类型是（ ）",
  "options": [
   {
    "value": "A",
    "text": "(x: number) -> string"
   },
   {
    "value": "B",
    "text": "(x: number) => string"
   },
   {
    "value": "C",
    "text": "function(number): string"
   },
   {
    "value": "D",
    "text": "x: number => string"
   }
  ],
  "answer": "B",
  "explain": "“接收一个数字、返回字符串”的函数类型是 (x: number) => string。",
  "id": "25"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "关于箭头函数的 this，下列说法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "箭头函数没有自己的 this，继承外层作用域"
   },
   {
    "value": "B",
    "text": "箭头函数的 this 永远指向 window"
   },
   {
    "value": "C",
    "text": "可以用 call 自由修改箭头函数的 this"
   },
   {
    "value": "D",
    "text": "箭头函数和普通函数的 this 规则完全相同"
   }
  ],
  "answer": "A",
  "explain": "箭头函数没有自己的 this，会继承外层作用域。",
  "id": "26"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "TypeScript 函数重载主要用于（ ）",
  "options": [
   {
    "value": "A",
    "text": "提高函数运行速度"
   },
   {
    "value": "B",
    "text": "自动生成函数实现"
   },
   {
    "value": "C",
    "text": "把多个函数合并成一个变量"
   },
   {
    "value": "D",
    "text": "为同一函数声明多组参数与返回值类型"
   }
  ],
  "answer": "D",
  "explain": "函数重载主要用于为同一函数声明多组参数与返回值类型。",
  "id": "27"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "一个函数没有 return 语句，也不返回任何值，其返回值类型通常标注为（ ）",
  "options": [
   {
    "value": "A",
    "text": "never"
   },
   {
    "value": "B",
    "text": "null"
   },
   {
    "value": "C",
    "text": "void"
   },
   {
    "value": "D",
    "text": "undefined 且必须显式写"
   }
  ],
  "answer": "C",
  "explain": "没有 return 语句的函数，返回值类型通常标注为 void。",
  "id": "28"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "const user = { name: 'Tom', age: 20 }; 推断出的类型是（ ）",
  "options": [
   {
    "value": "A",
    "text": "{ name: string; age: number }"
   },
   {
    "value": "B",
    "text": "any"
   },
   {
    "value": "C",
    "text": "object 且无具体属性"
   },
   {
    "value": "D",
    "text": "{ name: number; age: string }"
   }
  ],
  "answer": "A",
  "explain": "对象字面量推断出的类型是 { name: string; age: number }。",
  "id": "29"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "在 interface User 中定义可选的手机号属性，正确写法是（ ）",
  "options": [
   {
    "value": "A",
    "text": "phone: string"
   },
   {
    "value": "B",
    "text": "phone = string"
   },
   {
    "value": "C",
    "text": "phone?: string"
   },
   {
    "value": "D",
    "text": "?phone: string"
   }
  ],
  "answer": "C",
  "explain": "接口中定义可选属性正确写法是 phone?: string。",
  "id": "30"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "接口中用 readonly 修饰属性后，该属性（ ）",
  "options": [
   {
    "value": "A",
    "text": "可以在任意位置重复修改"
   },
   {
    "value": "B",
    "text": "初始化后不能再重新赋值"
   },
   {
    "value": "C",
    "text": "只能在函数内部修改"
   },
   {
    "value": "D",
    "text": "会自动变成私有属性"
   }
  ],
  "answer": "B",
  "explain": "readonly 属性初始化后不能再重新赋值。",
  "id": "31"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "定义 “键为字符串、值为数字” 的对象索引签名，正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "[key: number]: string"
   },
   {
    "value": "B",
    "text": "key: string: number"
   },
   {
    "value": "C",
    "text": "[string]: number"
   },
   {
    "value": "D",
    "text": "[key: string]: number"
   }
  ],
  "answer": "D",
  "explain": "键为字符串、值为数字的对象索引签名写法是 [key: string]: number。",
  "id": "32"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "关于 type 和 interface 描述对象，下列说法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "二者完全不能用于对象"
   },
   {
    "value": "B",
    "text": "interface 不能被类实现"
   },
   {
    "value": "C",
    "text": "type 可以描述对象类型，也能做联合、交叉等"
   },
   {
    "value": "D",
    "text": "type 不能写可选属性"
   }
  ],
  "answer": "C",
  "explain": "type 可以描述对象类型，也能做联合、交叉等；interface 可被类实现，D 错误。",
  "id": "33"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "对象中方法的简写类型写法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "sayHi(): void"
   },
   {
    "value": "B",
    "text": "sayHi -> void"
   },
   {
    "value": "C",
    "text": "sayHi: void()"
   },
   {
    "value": "D",
    "text": "void sayHi()"
   }
  ],
  "answer": "A",
  "explain": "对象中方法的简写类型写法是 sayHi(): void。",
  "id": "34"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "对对象解构并重命名，正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "const { name = userName } = user"
   },
   {
    "value": "B",
    "text": "const { name: userName } = user"
   },
   {
    "value": "C",
    "text": "const { name -> userName } = user"
   },
   {
    "value": "D",
    "text": "const userName: name = user"
   }
  ],
  "answer": "B",
  "explain": "对象解构并重命名：const { name: userName } = user。",
  "id": "35"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "访问可能为 null 的嵌套对象属性，最适合使用（ ）",
  "options": [
   {
    "value": "A",
    "text": "强制类型断言"
   },
   {
    "value": "B",
    "text": "any"
   },
   {
    "value": "C",
    "text": "可选链 ?."
   },
   {
    "value": "D",
    "text": "never"
   }
  ],
  "answer": "C",
  "explain": "访问可能为 null 的嵌套对象属性，最适合使用可选链 ?.。",
  "id": "36"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "函数接收对象参数并解构，类型标注正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "function print({ name }: { name: string }) {}"
   },
   {
    "value": "B",
    "text": "function print({ name }: string) {}"
   },
   {
    "value": "C",
    "text": "function print(name: object =) {}"
   },
   {
    "value": "D",
    "text": "function print({ name }: any[]) {}"
   }
  ],
  "answer": "A",
  "explain": "函数接收对象参数并解构时，类型标注为 { name }: { name: string }。",
  "id": "37"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "关于普通函数声明 function f() {}，下列说法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "不会被提升"
   },
   {
    "value": "B",
    "text": "只能在文件末尾调用"
   },
   {
    "value": "C",
    "text": "不能写类型"
   },
   {
    "value": "D",
    "text": "存在函数声明提升，可在声明前调用"
   }
  ],
  "answer": "D",
  "explain": "普通函数声明存在函数提升，可以在声明前调用。",
  "id": "38"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "参数类型为 string | number，在函数内判断 typeof x === 'string' 后，该分支中 x 被收窄为（ ）",
  "options": [
   {
    "value": "A",
    "text": "number"
   },
   {
    "value": "B",
    "text": "string"
   },
   {
    "value": "C",
    "text": "any"
   },
   {
    "value": "D",
    "text": "never"
   }
  ],
  "answer": "B",
  "explain": "参数为 string | number，在 typeof x === 'string' 的分支中，x 被收窄为 string。",
  "id": "39"
 },
 {
  "type": "single",
  "category": "函数和对象",
  "question": "const obj2 = { ...obj1 }; 这种对象展开通常实现的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "深拷贝所有层级"
   },
   {
    "value": "B",
    "text": "删除对象属性"
   },
   {
    "value": "C",
    "text": "浅拷贝对象一层"
   },
   {
    "value": "D",
    "text": "把对象转成数组"
   }
  ],
  "answer": "C",
  "explain": "对象展开 { ...obj1 } 通常实现的是浅拷贝一层。",
  "id": "40"
 },
 {
  "type": "single",
  "category": "类",
  "question": "声明一个类所使用的关键字是（ ）",
  "options": [
   {
    "value": "A",
    "text": "interface"
   },
   {
    "value": "B",
    "text": "class"
   },
   {
    "value": "C",
    "text": "struct"
   },
   {
    "value": "D",
    "text": "enum"
   }
  ],
  "answer": "B",
  "explain": "声明一个类使用的关键字是 class。",
  "id": "41"
 },
 {
  "type": "single",
  "category": "类",
  "question": "关于类构造函数的返回值类型，下列说法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "必须标注为 void"
   },
   {
    "value": "B",
    "text": "必须标注为类名"
   },
   {
    "value": "C",
    "text": "不需要标注，也不能标注返回类型"
   },
   {
    "value": "D",
    "text": "必须标注为 any"
   }
  ],
  "answer": "C",
  "explain": "类构造函数不需要标注返回类型，也不能标注返回类型。",
  "id": "42"
 },
 {
  "type": "single",
  "category": "类",
  "question": "类成员在书写时不加访问修饰符，其默认访问级别是（ ）",
  "options": [
   {
    "value": "A",
    "text": "public"
   },
   {
    "value": "B",
    "text": "private"
   },
   {
    "value": "C",
    "text": "protected"
   },
   {
    "value": "D",
    "text": "readonly"
   }
  ],
  "answer": "A",
  "explain": "类成员不加访问修饰符时，默认访问级别是 public。",
  "id": "43"
 },
 {
  "type": "single",
  "category": "类",
  "question": "用 private 修饰的成员可以被谁访问（ ）",
  "options": [
   {
    "value": "A",
    "text": "任何位置都可以"
   },
   {
    "value": "B",
    "text": "子类内部可以"
   },
   {
    "value": "C",
    "text": "类的实例在外部可以"
   },
   {
    "value": "D",
    "text": "只有声明它的类内部可以"
   }
  ],
  "answer": "D",
  "explain": "private 成员只有声明它的类内部可以访问。",
  "id": "44"
 },
 {
  "type": "single",
  "category": "类",
  "question": "用 protected 修饰的成员（ ）",
  "options": [
   {
    "value": "A",
    "text": "只能在本类内部访问"
   },
   {
    "value": "B",
    "text": "在任何位置都能访问"
   },
   {
    "value": "C",
    "text": "在本类和子类内部都能访问，外部不行"
   },
   {
    "value": "D",
    "text": "只能在子类外部访问"
   }
  ],
  "answer": "C",
  "explain": "protected 成员在本类和子类内部都能访问，外部不行。",
  "id": "45"
 },
 {
  "type": "single",
  "category": "类",
  "question": "用 readonly 修饰的属性允许被赋值的位置是（ ）",
  "options": [
   {
    "value": "A",
    "text": "声明处和构造函数中"
   },
   {
    "value": "B",
    "text": "类的任意方法中"
   },
   {
    "value": "C",
    "text": "任何位置"
   },
   {
    "value": "D",
    "text": "完全不能赋值"
   }
  ],
  "answer": "A",
  "explain": "readonly 属性允许在声明处和构造函数中赋值。",
  "id": "46"
 },
 {
  "type": "single",
  "category": "类",
  "question": "在子类的构造函数中调用父类的构造函数，正确写法是（ ）",
  "options": [
   {
    "value": "A",
    "text": "parent ()"
   },
   {
    "value": "B",
    "text": "super ()"
   },
   {
    "value": "C",
    "text": "this ()"
   },
   {
    "value": "D",
    "text": "base ()"
   }
  ],
  "answer": "B",
  "explain": "子类构造函数调用父类构造函数用 super()。",
  "id": "47"
 },
 {
  "type": "single",
  "category": "类",
  "question": "子类重写了父类的方法之后，如果仍想调用父类原来的实现，应使用（ ）",
  "options": [
   {
    "value": "A",
    "text": "this. 方法名 ()"
   },
   {
    "value": "B",
    "text": "父类名. 方法名 ()"
   },
   {
    "value": "C",
    "text": "super. 方法名 ()"
   },
   {
    "value": "D",
    "text": "无法调用"
   }
  ],
  "answer": "C",
  "explain": "调用父类原来的方法实现用 super.方法名()。",
  "id": "48"
 },
 {
  "type": "single",
  "category": "类",
  "question": "抽象类（abstract class）能否直接被实例化（）",
  "options": [
   {
    "value": "A",
    "text": "可以，和普通类一样"
   },
   {
    "value": "B",
    "text": "可以，但必须传入参数"
   },
   {
    "value": "C",
    "text": "可以，只需 new 之后强制类型转换"
   },
   {
    "value": "D",
    "text": "不能直接实例化，只能被继承或作为类型使用"
   }
  ],
  "answer": "D",
  "explain": "抽象类不能直接实例化，只能被继承或作为类型使用。",
  "id": "49"
 },
 {
  "type": "single",
  "category": "类",
  "question": "抽象方法必须声明在（ ）",
  "options": [
   {
    "value": "A",
    "text": "任意类中"
   },
   {
    "value": "B",
    "text": "接口中"
   },
   {
    "value": "C",
    "text": "抽象类中"
   },
   {
    "value": "D",
    "text": "普通函数中"
   }
  ],
  "answer": "C",
  "explain": "抽象方法必须声明在抽象类中。",
  "id": "50"
 },
 {
  "type": "single",
  "category": "类",
  "question": "一个类用 implements 实现接口时，必须（ ）",
  "options": [
   {
    "value": "A",
    "text": "只实现接口中的一个成员"
   },
   {
    "value": "B",
    "text": "继承接口的所有默认值"
   },
   {
    "value": "C",
    "text": "把接口改成抽象类"
   },
   {
    "value": "D",
    "text": "实现接口中定义的所有成员，否则会编译报错"
   }
  ],
  "answer": "D",
  "explain": "类实现接口时必须实现接口中定义的所有成员，否则编译报错。",
  "id": "51"
 },
 {
  "type": "single",
  "category": "类",
  "question": "类实现接口时，接口中定义的属性或方法不能被实现为（ ）",
  "options": [
   {
    "value": "A",
    "text": "public 成员"
   },
   {
    "value": "B",
    "text": "private 成员"
   },
   {
    "value": "C",
    "text": "只读属性"
   },
   {
    "value": "D",
    "text": "getter"
   }
  ],
  "answer": "B",
  "explain": "接口中定义的成员不能被实现为 private 成员。",
  "id": "52"
 },
 {
  "type": "single",
  "category": "类",
  "question": "构造函数参数写成 constructor (public name: string) 的作用是（ ）",
  "options": [
   {
    "value": "A",
    "text": "自动创建同名属性并完成赋值"
   },
   {
    "value": "B",
    "text": "只声明参数，不创建属性"
   },
   {
    "value": "C",
    "text": "创建私有属性 name"
   },
   {
    "value": "D",
    "text": "编译报错"
   }
  ],
  "answer": "A",
  "explain": "constructor(public name: string) 会自动创建同名属性并完成赋值。",
  "id": "53"
 },
 {
  "type": "single",
  "category": "类",
  "question": "用 static 修饰的成员（ ）",
  "options": [
   {
    "value": "A",
    "text": "通过实例对象访问"
   },
   {
    "value": "B",
    "text": "只能通过 this 访问"
   },
   {
    "value": "C",
    "text": "只能通过 super 访问"
   },
   {
    "value": "D",
    "text": "通过类名访问，不属于某个实例"
   }
  ],
  "answer": "D",
  "explain": "static 成员通过类名访问，不属于某个实例。",
  "id": "54"
 },
 {
  "type": "single",
  "category": "类",
  "question": "定义 getter 所用的关键字是（ ）",
  "options": [
   {
    "value": "A",
    "text": "get"
   },
   {
    "value": "B",
    "text": "setter"
   },
   {
    "value": "C",
    "text": "property"
   },
   {
    "value": "D",
    "text": "getValue"
   }
  ],
  "answer": "A",
  "explain": "定义 getter 使用的关键字是 get。",
  "id": "55"
 },
 {
  "type": "single",
  "category": "类",
  "question": "判断某个对象是否由某个类创建，应使用（ ）",
  "options": [
   {
    "value": "A",
    "text": "typeof"
   },
   {
    "value": "B",
    "text": "instanceof"
   },
   {
    "value": "C",
    "text": "in"
   },
   {
    "value": "D",
    "text": "=="
   }
  ],
  "answer": "B",
  "explain": "判断对象是否由某个类创建应使用 instanceof。",
  "id": "56"
 },
 {
  "type": "single",
  "category": "类",
  "question": "关于 “类名可以用作类型”，正确的说法是（ ）",
  "options": [
   {
    "value": "A",
    "text": "类名只能当值使用"
   },
   {
    "value": "B",
    "text": "必须配合 typeof 才能当类型"
   },
   {
    "value": "C",
    "text": "只能用 any 替代"
   },
   {
    "value": "D",
    "text": "类名既可以当值使用，也可以当类型使用"
   }
  ],
  "answer": "D",
  "explain": "类名既可以当值使用，也可以当类型使用。",
  "id": "57"
 },
 {
  "type": "single",
  "category": "类",
  "question": "用 # 声明的私有字段（如 #count）与用 private 修饰符相比主要区别是（）",
  "options": [
   {
    "value": "A",
    "text": "两者完全等价"
   },
   {
    "value": "B",
    "text": "# 字段只能在构造函数中使用"
   },
   {
    "value": "C",
    "text": "# 是真正的运行时私有字段，外部无法访问"
   },
   {
    "value": "D",
    "text": "private 才是运行时私有"
   }
  ],
  "answer": "C",
  "explain": "# 声明的私有字段是真正的运行时私有字段，外部无法访问；private 只在编译期检查。",
  "id": "58"
 },
 {
  "type": "single",
  "category": "类",
  "question": "TypeScript 中一个类可以继承几个父类（ ）",
  "options": [
   {
    "value": "A",
    "text": "一个"
   },
   {
    "value": "B",
    "text": "两个"
   },
   {
    "value": "C",
    "text": "多个"
   },
   {
    "value": "D",
    "text": "不限"
   }
  ],
  "answer": "A",
  "explain": "TypeScript 中一个类只能继承一个父类。",
  "id": "59"
 },
 {
  "type": "single",
  "category": "类",
  "question": "定义泛型类 class Box<T>，创建实例时，说法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "必须省略类型参数"
   },
   {
    "value": "B",
    "text": "可以显式传入类型参数，也可省略而由 TypeScript 推断"
   },
   {
    "value": "C",
    "text": "只能用 any 作为类型参数"
   },
   {
    "value": "D",
    "text": "不能传类型参数"
   }
  ],
  "answer": "B",
  "explain": "创建泛型类实例时可以显式传入类型参数，也可以省略而由 TypeScript 推断。",
  "id": "60"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "泛型最核心的作用是（ ）",
  "options": [
   {
    "value": "A",
    "text": "提升代码运行速度"
   },
   {
    "value": "B",
    "text": "替代所有接口"
   },
   {
    "value": "C",
    "text": "让类型可以参数化，在复用代码的同时保留类型检查"
   },
   {
    "value": "D",
    "text": "把 TypeScript 编译成 JavaScript"
   }
  ],
  "answer": "C",
  "explain": "泛型最核心的作用是类型参数化：复用代码的同时保留类型检查。",
  "id": "61"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "下列泛型函数的定义语法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "function fn<T>(x: T): T { }"
   },
   {
    "value": "B",
    "text": "function fn(x<T>): T { }"
   },
   {
    "value": "C",
    "text": "function fn<T>(x): T { }"
   },
   {
    "value": "D",
    "text": "function<T> fn (x: T): T { }"
   }
  ],
  "answer": "A",
  "explain": "泛型函数写法是 function fn<T>(x: T): T，类型参数写在函数名后。",
  "id": "62"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "为泛型参数添加约束所使用的关键字是（ ）",
  "options": [
   {
    "value": "A",
    "text": "implements"
   },
   {
    "value": "B",
    "text": "keyof"
   },
   {
    "value": "C",
    "text": "as"
   },
   {
    "value": "D",
    "text": "extends"
   }
  ],
  "answer": "D",
  "explain": "泛型约束用 extends 关键字，如 T extends string。",
  "id": "63"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "调用泛型函数时，以下哪种情况可以省略类型实参（ ）",
  "options": [
   {
    "value": "A",
    "text": "任何时候都不能省略"
   },
   {
    "value": "B",
    "text": "当类型参数能根据传入的实参自动推断出来时"
   },
   {
    "value": "C",
    "text": "只有当返回值为 void 时"
   },
   {
    "value": "D",
    "text": "只有类中的泛型方法能省略"
   }
  ],
  "answer": "B",
  "explain": "当类型参数能根据传入的实参自动推断出来时，可以省略类型实参。",
  "id": "64"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "写法 <T extends string> 的含义是（ ）",
  "options": [
   {
    "value": "A",
    "text": "T 只能是 any"
   },
   {
    "value": "B",
    "text": "T 与 string 无关"
   },
   {
    "value": "C",
    "text": "T 必须满足 string 这一类型约束"
   },
   {
    "value": "D",
    "text": "T 必须是字面量 'string'"
   }
  ],
  "answer": "C",
  "explain": "<T extends string> 表示 T 受 string 约束，必须是字符串或字符串的子类型。",
  "id": "65"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "对于类型 T，keyof T 得到的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "T 所有属性名组成的联合类型"
   },
   {
    "value": "B",
    "text": "T 所有属性值组成的联合类型"
   },
   {
    "value": "C",
    "text": "一个数组类型"
   },
   {
    "value": "D",
    "text": "一个布尔类型"
   }
  ],
  "answer": "A",
  "explain": "keyof T 得到的是 T 所有属性名组成的联合类型。",
  "id": "66"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "声明 <K extends keyof T> 通常用于（ ）",
  "options": [
   {
    "value": "A",
    "text": "限制 K 必须是数字"
   },
   {
    "value": "B",
    "text": "在运行时判断 K 是否存在"
   },
   {
    "value": "C",
    "text": "把 K 自动变成 any"
   },
   {
    "value": "D",
    "text": "约束 K 必须是 T 的某个属性名"
   }
  ],
  "answer": "D",
  "explain": "<K extends keyof T> 把 K 约束为 T 的某个属性名。",
  "id": "67"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "下列泛型接口的定义写法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "interface Box {value: T}"
   },
   {
    "value": "B",
    "text": "interface Box<T> { value: T }"
   },
   {
    "value": "C",
    "text": "interface<T> Box {value: T}"
   },
   {
    "value": "D",
    "text": "interface Box (T) { value: T }"
   }
  ],
  "answer": "B",
  "explain": "泛型接口写法是 interface Box<T> { value: T }。",
  "id": "68"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "为泛型参数设置默认类型，正确写法是（ ）",
  "options": [
   {
    "value": "A",
    "text": "function fn<T = string>(x: T) { }"
   },
   {
    "value": "B",
    "text": "function fn(x: T) { }"
   },
   {
    "value": "C",
    "text": "function fn<T ? string>(x: T) { }"
   },
   {
    "value": "D",
    "text": "function fn<T => string>(x: T) { }"
   }
  ],
  "answer": "A",
  "explain": "泛型参数默认类型写法是 <T = string>。",
  "id": "69"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "已有泛型类 class Box<T> {}，创建元素为数字的实例，正确写法是（ ）",
  "options": [
   {
    "value": "A",
    "text": "Box<number>()"
   },
   {
    "value": "B",
    "text": "new Box<T>()"
   },
   {
    "value": "C",
    "text": "new Box<number>()"
   },
   {
    "value": "D",
    "text": "new Box (number)"
   }
  ],
  "answer": "C",
  "explain": "创建元素为 number 的泛型类实例：new Box<number>()。",
  "id": "70"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "某个函数需要两个类型参数，正确写法是（ ）",
  "options": [
   {
    "value": "A",
    "text": "fn<T; U>()"
   },
   {
    "value": "B",
    "text": "fn<T, U>()"
   },
   {
    "value": "C",
    "text": "fn<T & U>()"
   },
   {
    "value": "D",
    "text": "fn<T | U>()"
   }
  ],
  "answer": "B",
  "explain": "多个类型参数用逗号分隔：fn<T, U>()。",
  "id": "71"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "关于泛型与 any 的区别，说法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "二者完全等价"
   },
   {
    "value": "B",
    "text": "any 比泛型更安全"
   },
   {
    "value": "C",
    "text": "泛型只在运行时才起作用"
   },
   {
    "value": "D",
    "text": "泛型能保留类型之间的关联并参与检查，any 会放弃类型检查"
   }
  ],
  "answer": "D",
  "explain": "泛型保留类型之间的关联并参与检查；any 会放弃类型检查。",
  "id": "72"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "Array<T> 与 T[] 的关系是（ ）",
  "options": [
   {
    "value": "A",
    "text": "完全不同，不能互换"
   },
   {
    "value": "B",
    "text": "T [] 只能存对象"
   },
   {
    "value": "C",
    "text": "二者表示同一种数组类型"
   },
   {
    "value": "D",
    "text": "Array<T> 只能存一个元素"
   }
  ],
  "answer": "C",
  "explain": "Array<T> 与 T[] 表示同一种数组类型，可以互换。",
  "id": "73"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "传入的类型实参不满足泛型约束时，结果是（ ）",
  "options": [
   {
    "value": "A",
    "text": "在编译阶段报类型错误"
   },
   {
    "value": "B",
    "text": "只有运行时才报错"
   },
   {
    "value": "C",
    "text": "被自动转换为 any"
   },
   {
    "value": "D",
    "text": "约束被自动忽略"
   }
  ],
  "answer": "A",
  "explain": "类型实参不满足约束时在编译阶段就会报类型错误。",
  "id": "74"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "关于泛型参数名 T，下列说法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "T 是保留关键字，不能修改"
   },
   {
    "value": "B",
    "text": "T 只能是类的类型"
   },
   {
    "value": "C",
    "text": "T 会生成一个运行时变量"
   },
   {
    "value": "D",
    "text": "T 只是约定俗成的名称，可替换为其他合法标识符"
   }
  ],
  "answer": "D",
  "explain": "T 只是约定俗成的类型参数名，可替换为其他合法标识符。",
  "id": "75"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "泛型函数返回值标注为 T[]，表示（ ）",
  "options": [
   {
    "value": "A",
    "text": "返回任意类型"
   },
   {
    "value": "B",
    "text": "返回元素类型为 T 的数组"
   },
   {
    "value": "C",
    "text": "返回一个 T 类型的对象"
   },
   {
    "value": "D",
    "text": "返回字符串"
   }
  ],
  "answer": "B",
  "explain": "返回值标注 T[] 表示返回元素类型为 T 的数组。",
  "id": "76"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "下列属于泛型工具类型的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "Partial<T>"
   },
   {
    "value": "B",
    "text": "String"
   },
   {
    "value": "C",
    "text": "Object"
   },
   {
    "value": "D",
    "text": "Function"
   }
  ],
  "answer": "A",
  "explain": "Partial<T> 是 TypeScript 内置工具类型；String、Object、Function 不是。",
  "id": "77"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "泛型约束中的 extends 与类实现接口的 implements，区别是（ ）",
  "options": [
   {
    "value": "A",
    "text": "二者完全等价"
   },
   {
    "value": "B",
    "text": "extends 用于类实现接口"
   },
   {
    "value": "C",
    "text": "implements 用于泛型约束"
   },
   {
    "value": "D",
    "text": "extends 用于泛型约束和类继承，implements 用于类实现接口"
   }
  ],
  "answer": "D",
  "explain": "extends 用于泛型约束和类继承，implements 用于类实现接口。",
  "id": "78"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "在 .tsx 文件中书写泛型箭头函数时，为避免与 JSX 标签冲突，推荐写法是（ ）",
  "options": [
   {
    "value": "A",
    "text": "<T>(x: T) => x"
   },
   {
    "value": "B",
    "text": "<T,>(x: T) => x"
   },
   {
    "value": "C",
    "text": "(x: T) => T"
   },
   {
    "value": "D",
    "text": "function<T>(x: T)"
   }
  ],
  "answer": "B",
  "explain": ".tsx 中泛型箭头函数写 <T,> 可避免被解析为 JSX 标签。",
  "id": "79"
 },
 {
  "type": "single",
  "category": "泛型",
  "question": "关于类实现泛型接口，说法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "实现时必须把类型参数写成 any"
   },
   {
    "value": "B",
    "text": "泛型接口不能被类实现"
   },
   {
    "value": "C",
    "text": "类可以用 implements Box<string> 的形式指定具体类型参数"
   },
   {
    "value": "D",
    "text": "泛型接口只能用于函数"
   }
  ],
  "answer": "C",
  "explain": "类可以实现具体化的泛型接口，如 implements Box<string>。",
  "id": "80"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "关于装饰器的本质，下列说法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "一种运行时才生效的语法糖，主要用来提升性能"
   },
   {
    "value": "B",
    "text": "本质是一个函数（表达式），在类定义阶段对类或类成员进行增强"
   },
   {
    "value": "C",
    "text": "一种新增的数据类型"
   },
   {
    "value": "D",
    "text": "一种模块加载机制"
   }
  ],
  "answer": "B",
  "explain": "装饰器本质是一个函数（表达式），在类定义阶段对类或类成员进行增强。",
  "id": "81"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "使用旧版（实验性）装饰器语法，需要在 tsconfig.json 中开启的编译选项是（）",
  "options": [
   {
    "value": "A",
    "text": "strict"
   },
   {
    "value": "B",
    "text": "allowJs"
   },
   {
    "value": "C",
    "text": "noImplicitAny"
   },
   {
    "value": "D",
    "text": "experimentalDecorators"
   }
  ],
  "answer": "D",
  "explain": "旧版装饰器需要开启 tsconfig.json 中的 experimentalDecorators。",
  "id": "82"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "类装饰器接收到的参数是（ ）",
  "options": [
   {
    "value": "A",
    "text": "类的构造函数"
   },
   {
    "value": "B",
    "text": "类的原型对象"
   },
   {
    "value": "C",
    "text": "类的实例对象"
   },
   {
    "value": "D",
    "text": "类名这个字符串"
   }
  ],
  "answer": "A",
  "explain": "类装饰器接收的参数是类的构造函数。",
  "id": "83"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "方法装饰器接收的三个参数依次是（ ）",
  "options": [
   {
    "value": "A",
    "text": "descriptor、propertyKey、target"
   },
   {
    "value": "B",
    "text": "target、descriptor、propertyKey"
   },
   {
    "value": "C",
    "text": "target、propertyKey、descriptor"
   },
   {
    "value": "D",
    "text": "propertyKey、target、descriptor"
   }
  ],
  "answer": "C",
  "explain": "方法装饰器三个参数依次是 target、propertyKey、descriptor。",
  "id": "84"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "属性装饰器接收到的参数是（ ）",
  "options": [
   {
    "value": "A",
    "text": "只有属性名"
   },
   {
    "value": "B",
    "text": "target（静态成员为构造函数，实例成员为原型）和属性名"
   },
   {
    "value": "C",
    "text": "descriptor 和 target"
   },
   {
    "value": "D",
    "text": "只有 descriptor"
   }
  ],
  "answer": "B",
  "explain": "属性装饰器接收 target（静态成员为构造函数，实例成员为原型）和属性名。",
  "id": "85"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "类装饰器如果返回了一个值，这个返回值的含义是（ ）",
  "options": [
   {
    "value": "A",
    "text": "返回值会被忽略"
   },
   {
    "value": "B",
    "text": "作为该类的新属性"
   },
   {
    "value": "C",
    "text": "作为构造函数的默认参数"
   },
   {
    "value": "D",
    "text": "返回一个新的构造函数，用来替换原来的类"
   }
  ],
  "answer": "D",
  "explain": "类装饰器返回一个新构造函数时，会替换原来的类。",
  "id": "86"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "关于类装饰器的执行时机，正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "在类定义（声明）时执行一次，不是每次 new 时执行"
   },
   {
    "value": "B",
    "text": "每 new 一个实例时执行一次"
   },
   {
    "value": "C",
    "text": "只在调用被装饰的方法时执行"
   },
   {
    "value": "D",
    "text": "编译完成后就不会被执行"
   }
  ],
  "answer": "A",
  "explain": "类装饰器在类定义（声明）时执行一次，不是每次 new 实例时执行。",
  "id": "87"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "同一个目标上叠加多个装饰器时，执行顺序是（ ）",
  "options": [
   {
    "value": "A",
    "text": "严格从上到下依次执行"
   },
   {
    "value": "B",
    "text": "顺序随机，不可预期"
   },
   {
    "value": "C",
    "text": "由近到远，即从下往上（由内向外）依次执行"
   },
   {
    "value": "D",
    "text": "只执行最上面的一个"
   }
  ],
  "answer": "C",
  "explain": "多个装饰器叠加时由近到远、从下往上（由内向外）执行。",
  "id": "88"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "用方法装饰器增强原方法，通常的正确做法是（ ）",
  "options": [
   {
    "value": "A",
    "text": "直接给原型重新赋值新函数即可，不需要处理 descriptor"
   },
   {
    "value": "B",
    "text": "在构造函数中替换方法"
   },
   {
    "value": "C",
    "text": "只能用类装饰器实现，方法装饰器做不到"
   },
   {
    "value": "D",
    "text": "先保存 descriptor.value，再重写 descriptor.value，最后返回 descriptor"
   }
  ],
  "answer": "D",
  "explain": "增强方法的标准做法：先保存 descriptor.value，再重写 descriptor.value，最后返回 descriptor。",
  "id": "89"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "方法装饰器中，descriptor 里保存原方法本身的属性是（ ）",
  "options": [
   {
    "value": "A",
    "text": "get"
   },
   {
    "value": "B",
    "text": "value"
   },
   {
    "value": "C",
    "text": "writable"
   },
   {
    "value": "D",
    "text": "configurable"
   }
  ],
  "answer": "B",
  "explain": "descriptor.value 保存原方法本身。",
  "id": "90"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "在装饰器中调用原方法并保证 this 指向正确，常用写法是（ ）",
  "options": [
   {
    "value": "A",
    "text": "original (args)"
   },
   {
    "value": "B",
    "text": "original.call (args, this)"
   },
   {
    "value": "C",
    "text": "original.apply (this, args)"
   },
   {
    "value": "D",
    "text": "this.original (args)"
   }
  ],
  "answer": "C",
  "explain": "调用原方法并保证 this 指向正确，常用 original.apply(this, args)。",
  "id": "91"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "参数装饰器接收的第三个参数表示（ ）",
  "options": [
   {
    "value": "A",
    "text": "该参数在参数列表中的索引"
   },
   {
    "value": "B",
    "text": "该参数的默认值"
   },
   {
    "value": "C",
    "text": "该参数的类型名称字符串"
   },
   {
    "value": "D",
    "text": "该方法的参数总个数"
   }
  ],
  "answer": "A",
  "explain": "参数装饰器的第三个参数是该参数在参数列表中的索引。",
  "id": "92"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "装饰一个访问器（get /set）时，descriptor 上应操作的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "value"
   },
   {
    "value": "B",
    "text": "writable"
   },
   {
    "value": "C",
    "text": "enumerable"
   },
   {
    "value": "D",
    "text": "get /set 属性"
   }
  ],
  "answer": "D",
  "explain": "装饰访问器（get/set）时操作 descriptor 上的 get / set 属性。",
  "id": "93"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "关于新版（标准 / Stage 3）装饰器，说法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "写法与旧版完全一样"
   },
   {
    "value": "B",
    "text": "第二个参数是 context 对象，签名与旧版不同"
   },
   {
    "value": "C",
    "text": "新版不需要任何编译配置"
   },
   {
    "value": "D",
    "text": "新版只能用于装饰类"
   }
  ],
  "answer": "B",
  "explain": "新版（Stage 3）装饰器第二个参数是 context 对象，签名与旧版不同。",
  "id": "94"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "在类装饰器中给类的实例增加一个成员，正确写法是（ ）",
  "options": [
   {
    "value": "A",
    "text": "constructor.prototype.tag = 'x'"
   },
   {
    "value": "B",
    "text": "constructor.tag = 'x'，实例上就能访问"
   },
   {
    "value": "C",
    "text": "this.tag = 'x'"
   },
   {
    "value": "D",
    "text": "constructor.constructor.tag = 'x'"
   }
  ],
  "answer": "A",
  "explain": "在类装饰器中给实例增加成员：constructor.prototype.tag = 'x'。",
  "id": "95"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "下列哪个目标不能直接使用 TypeScript 装饰器（ ）",
  "options": [
   {
    "value": "A",
    "text": "类"
   },
   {
    "value": "B",
    "text": "类的方法"
   },
   {
    "value": "C",
    "text": "普通函数声明"
   },
   {
    "value": "D",
    "text": "类的属性"
   }
  ],
  "answer": "C",
  "explain": "普通函数声明不能直接使用装饰器；装饰器用于类及其成员。",
  "id": "96"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "关于 emitDecoratorMetadata 选项，说法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "开启后装饰器会自动执行"
   },
   {
    "value": "B",
    "text": "它是使用装饰器语法的必需项"
   },
   {
    "value": "C",
    "text": "开启后就不需要 experimentalDecorators 了"
   },
   {
    "value": "D",
    "text": "它会让编译结果带上类型元数据，配合 reflect-metadata 可在运行时读取类型信息"
   }
  ],
  "answer": "D",
  "explain": "emitDecoratorMetadata 让编译结果带上类型元数据，配合 reflect-metadata 可在运行时读取类型信息。",
  "id": "97"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "方法装饰器返回 undefined 时意味着（ ）",
  "options": [
   {
    "value": "A",
    "text": "沿用原来的 descriptor，等价于不做替换"
   },
   {
    "value": "B",
    "text": "该方法被删除"
   },
   {
    "value": "C",
    "text": "编译报错"
   },
   {
    "value": "D",
    "text": "该方法返回值变为 void"
   }
  ],
  "answer": "A",
  "explain": "方法装饰器返回 undefined 时沿用原来的 descriptor，等价于不做替换。",
  "id": "98"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "想让一个类的每个实例都拥有额外的初始化数据，比较标准的做法是（ ）",
  "options": [
   {
    "value": "A",
    "text": "在类装饰器里直接修改原类构造函数的源码"
   },
   {
    "value": "B",
    "text": "类装饰器返回一个继承原类的新类，在构造函数或字段中初始化"
   },
   {
    "value": "C",
    "text": "在属性装饰器里给实例赋值"
   },
   {
    "value": "D",
    "text": "在方法装饰器里完成初始化"
   }
  ],
  "answer": "B",
  "explain": "给每个实例增加初始化数据的标准做法：类装饰器返回继承原类的新类，在构造函数或字段中初始化。",
  "id": "99"
 },
 {
  "type": "single",
  "category": "装饰器",
  "question": "关于装饰器与实例的关系，说法正确的是（ ）",
  "options": [
   {
    "value": "A",
    "text": "对已经创建好的实例会立即生效并重新装饰"
   },
   {
    "value": "B",
    "text": "装饰器会为每个实例单独复制一份装饰逻辑"
   },
   {
    "value": "C",
    "text": "装饰器在类定义阶段作用于类本身，已存在的实例不会被 “重新装饰”"
   },
   {
    "value": "D",
    "text": "每 new 一个实例都会重新执行一次类装饰器"
   }
  ],
  "answer": "C",
  "explain": "装饰器在类定义阶段作用于类本身，已经存在的实例不会被“重新装饰”。",
  "id": "100"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "TypeScript 是 JavaScript 的超集，最终可以编译为 JavaScript。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "TypeScript 在 JavaScript 基础上增加了静态类型、接口、泛型等特性，编译后会生成普通 JavaScript 代码。",
  "id": "101"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "TypeScript 代码只能在浏览器中运行，不能在 Node.js 中运行。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "×",
  "explain": "TypeScript 可以编译为 JavaScript 后在 Node.js 中运行，也可以通过 ts-node 等工具直接执行。",
  "id": "102"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "string 类型的变量可以直接赋值为数字。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "×",
  "explain": "string 与 number 是不同的基础类型，把数字赋值给字符串变量会产生类型错误。",
  "id": "103"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "any 类型可以关闭部分类型检查，但滥用会降低 TypeScript 的类型保护能力。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "any 允许任意赋值和调用，相当于绕过类型检查，因此应尽量少用。",
  "id": "104"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "unknown 比 any 更安全，因为使用前通常需要先进行类型判断。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "unknown 表示未知类型，不能直接访问属性或调用方法，需要通过 typeof、类型守卫等方式收窄类型。",
  "id": "105"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "void 表示函数没有返回值，而 never 表示函数永远不会正常返回。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "void 用于描述无返回值的函数；never 常用于抛出异常或无限循环的函数。",
  "id": "106"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "可选属性 name?: string 表示该属性可以不存在，也可以为 undefined。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "? 表示属性可选，对象中可以不写该属性。",
  "id": "107"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "接口中的方法必须在实现类中使用 public 关键字显式声明。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "×",
  "explain": "类实现接口时，方法默认是 public，不需要必须显式写出 public。",
  "id": "108"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "泛型可以让函数在保持类型关系的同时，兼容多种类型。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "例如 identity<T>(value: T): T 可以保证参数类型和返回值类型一致。",
  "id": "109"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "泛型约束 T extends string 表示 T 必须是字符串或字符串的子类型。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "extends 在泛型中表示约束，即 T 必须满足指定类型的结构。",
  "id": "110"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "联合类型 string | number 的变量可以直接调用字符串的 toUpperCase() 方法。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "×",
  "explain": "联合类型需要先缩小类型范围，例如通过 typeof 判断后，才能安全调用只属于字符串的方法。",
  "id": "111"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "类型断言 value as string 会在运行时把 value 转换成字符串。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "×",
  "explain": "类型断言只影响编译期的类型检查，不会改变运行时的数据类型。",
  "id": "112"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "readonly 修饰的属性在对象初始化之后不能再重新赋值。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "readonly 只限制赋值操作，不会像 const 一样限制所有对象内部的修改，例如数组内容仍可能变化。",
  "id": "113"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "类的 private 成员只能在当前类内部访问。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "private 是访问修饰符，类外部不能直接访问，子类也不能直接访问。",
  "id": "114"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "子类可以覆盖父类的方法，并且方法名、参数和返回类型需要符合继承要求。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "方法重写需要保持兼容，否则 TypeScript 可能报类型不兼容错误。",
  "id": "115"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "抽象类可以直接通过 new 创建实例。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "×",
  "explain": "抽象类不能直接实例化，只能由子类继承并实现其中的抽象成员。",
  "id": "116"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "enum 既可以定义数字枚举，也可以定义字符串枚举。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "例如 enum Color { Red, Green } 是数字枚举，enum Color { Red = \"RED\" } 是字符串枚举。",
  "id": "117"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "函数的剩余参数 ...args: number[] 必须放在参数列表的最后。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "剩余参数用于接收多个参数，它后面不能再出现普通参数。",
  "id": "118"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "在 TypeScript 中，函数重载只需要写多个函数声明，不需要编写函数实现。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "×",
  "explain": "函数重载可以有多个声明，但必须有一个兼容所有重载签名的实现函数。",
  "id": "119"
 },
 {
  "type": "judge",
  "category": "TypeScript 判断",
  "question": "keyof T 表示获取类型 T 所有属性名组成的联合类型。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "例如 keyof { name: string; age: number } 的结果是 \"name\" | \"age\"。",
  "id": "120"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "target 用于指定编译后 JavaScript 的目标版本。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "target 决定输出的 JavaScript 语法版本，如 ES5、ES2015、ESNext。",
  "id": "121"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "module 用于设置编译后代码的模块规范。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "module 可设置为 CommonJS、ESNext、AMD、UMD 等模块格式。",
  "id": "122"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "strict: true 只会开启 noImplicitAny，不会影响其他严格检查项。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "×",
  "explain": "strict: true 会同时开启 noImplicitAny、strictNullChecks、strictFunctionTypes、strictBindCallApply 等多项检查。",
  "id": "123"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "outDir 用于指定编译后文件的输出目录。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "编译器会把生成的 .js、.d.ts、.map 等文件输出到 outDir 指定的目录。",
  "id": "124"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "include 用于排除不参与编译的文件或目录。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "×",
  "explain": "include 用于指定需要包含在编译中的文件或目录；排除文件应使用 exclude。",
  "id": "125"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "exclude 默认会排除 node_modules 目录。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "如果没有特别配置，exclude 默认包含 node_modules、bower_components、jspm_packages 和 outDir。",
  "id": "126"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "noEmit: true 表示编译时不生成 JavaScript 文件。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "noEmit 只进行类型检查，不输出编译产物，常用于类型检查工具或开发阶段。",
  "id": "127"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "sourceMap: true 可以生成用于调试的 source map 文件。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "开启后会生成 .js.map 文件，方便在浏览器或编辑器中调试原始 TypeScript 代码。",
  "id": "128"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "rootDir 的作用是指定编译输出文件的根目录。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "×",
  "explain": "rootDir 指定的是源码根目录，用于控制输出目录结构；输出目录由 outDir 指定。",
  "id": "129"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "esModuleInterop 主要用于改善 ES Module 与 CommonJS 之间的导入兼容。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "开启后，使用 import 导入 CommonJS 模块时可以更方便地使用默认导入，并自动处理 __importDefault 等兼容逻辑。",
  "id": "130"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "declaration: true 会生成 .d.ts 类型声明文件。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "开启后，编译器会为导出的代码生成类型声明文件，常用于发布第三方库。",
  "id": "131"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "experimentalDecorators 用于支持装饰器语法，开启后即可使用所有新版装饰器特性。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "×",
  "explain": "experimentalDecorators 支持的是实验性装饰器，不等同于已经稳定的 ECMAScript 装饰器；新版装饰器还可能需要 decorators 配置。",
  "id": "132"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "lib 用于指定编译时可用的内置类型库，例如 DOM、ES2020。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "lib 决定代码可以使用哪些标准 API 和类型，如 Math、Promise、document 等。",
  "id": "133"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "如果没有配置 include，TypeScript 会默认编译当前目录下所有符合条件的 .ts、.tsx 文件。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "未设置 include 时，默认会包含当前目录及其子目录中的 .ts、.tsx 和 .d.ts 文件。",
  "id": "134"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "skipLibCheck 用于跳过第三方声明文件的类型检查，通常可以提高编译速度。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "它会跳过 .d.ts 文件内部的类型检查，但仍会检查项目代码以及项目代码与声明文件之间的类型关系。",
  "id": "135"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "baseUrl 用于设置非相对模块导入的基础路径。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "例如 baseUrl 设为 \"src\" 后，import { a } from \"utils\" 会从 src/utils 中查找。",
  "id": "136"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "paths 必须单独使用，不能与 baseUrl 配合配置路径别名。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "×",
  "explain": "paths 通常与 baseUrl 配合使用，也可以在不设置 baseUrl 时通过相对路径配置。",
  "id": "137"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "jsx 用于配置 JSX 语法的编译方式，例如 react、react-jsx。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "react 会生成 React.createElement 调用，react-jsx 使用新版 JSX 转换，无需手动导入 React。",
  "id": "138"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "tsconfig.json 中的注释可以使用 // 单行注释。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "TypeScript 对 tsconfig.json 支持 JSONC，即允许使用 // 和 /* */ 注释。",
  "id": "139"
 },
 {
  "type": "judge",
  "category": "tsconfig.json 判断",
  "question": "修改 tsconfig.json 后，需要重新执行编译命令，配置才会生效。",
  "options": [
   {
    "value": "√",
    "text": "正确"
   },
   {
    "value": "×",
    "text": "错误"
   }
  ],
  "answer": "√",
  "explain": "命令行编译需要重新运行；如果使用 tsc --watch 或 IDE 的语言服务，通常会自动检测配置变化。",
  "id": "140"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "下列属于 HTML 语义化标签的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "<header>"
   },
   {
    "value": "B",
    "text": "<nav>"
   },
   {
    "value": "C",
    "text": "<div>"
   },
   {
    "value": "D",
    "text": "<article>"
   }
  ],
  "answer": "ABD",
  "explain": "header、nav、article 都是 HTML 语义化标签；div 没有语义。",
  "id": "141"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "下列属于块级元素的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "<div>"
   },
   {
    "value": "B",
    "text": "<p>"
   },
   {
    "value": "C",
    "text": "<span>"
   },
   {
    "value": "D",
    "text": "<h1>"
   }
  ],
  "answer": "ABD",
  "explain": "div、p、h1 是块级元素；span 是行内元素。",
  "id": "142"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "下列属于行内元素的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "<a>"
   },
   {
    "value": "B",
    "text": "<strong>"
   },
   {
    "value": "C",
    "text": "<li>"
   },
   {
    "value": "D",
    "text": "<img>"
   }
  ],
  "answer": "ABD",
  "explain": "a、strong、img 是行内（img 为行内替换元素）；li 是块级元素。",
  "id": "143"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "关于 id 和 class，下列说法正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "id 在同一页面中通常唯一"
   },
   {
    "value": "B",
    "text": "class 可以重复使用"
   },
   {
    "value": "C",
    "text": "id 选择器使用 . 表示"
   },
   {
    "value": "D",
    "text": "class 选择器使用 # 表示"
   }
  ],
  "answer": "AB",
  "explain": "id 在同一页面中通常唯一，class 可以重复使用；. 是 class 选择器，# 是 id 选择器。",
  "id": "144"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "下列属于 CSS 引入方式的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "行内样式"
   },
   {
    "value": "B",
    "text": "内部样式表"
   },
   {
    "value": "C",
    "text": "外部样式表"
   },
   {
    "value": "D",
    "text": "数据库样式"
   }
  ],
  "answer": "ABC",
  "explain": "CSS 引入方式有行内样式、内部样式表、外部样式表；没有“数据库样式”。",
  "id": "145"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "下列属于 CSS 基础选择器的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "元素选择器"
   },
   {
    "value": "B",
    "text": "类选择器"
   },
   {
    "value": "C",
    "text": "ID 选择器"
   },
   {
    "value": "D",
    "text": "伪类选择器"
   }
  ],
  "answer": "ABCD",
  "explain": "元素选择器、类选择器、ID 选择器、伪类选择器都属于 CSS 基础选择器。",
  "id": "146"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "下列属于 CSS 盒模型组成部分的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "content"
   },
   {
    "value": "B",
    "text": "padding"
   },
   {
    "value": "C",
    "text": "border"
   },
   {
    "value": "D",
    "text": "margin"
   }
  ],
  "answer": "ABCD",
  "explain": "盒模型由 content、padding、border、margin 四部分组成。",
  "id": "147"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "关于 box-sizing，下列说法正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "content-box 中的 width 只包含内容区"
   },
   {
    "value": "B",
    "text": "border-box 中的 width 包含内容、内边距和边框"
   },
   {
    "value": "C",
    "text": "border-box 不包含内边距"
   },
   {
    "value": "D",
    "text": "content-box 中的边框会额外增加元素尺寸"
   }
  ],
  "answer": "ABD",
  "explain": "content-box 的 width 只包含内容区；border-box 的 width 包含内容、内边距和边框，所以 C 错误。",
  "id": "148"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "下列可以使元素隐藏的方式有（ ）",
  "options": [
   {
    "value": "A",
    "text": "display: none"
   },
   {
    "value": "B",
    "text": "visibility: hidden"
   },
   {
    "value": "C",
    "text": "opacity: 0"
   },
   {
    "value": "D",
    "text": "font-size: 0"
   }
  ],
  "answer": "ABC",
  "explain": "display:none 不占位；visibility:hidden 占位但不可见；opacity:0 透明但占位；font-size:0 不是标准隐藏方式。",
  "id": "149"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "下列属于表单控件的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "<input>"
   },
   {
    "value": "B",
    "text": "<select>"
   },
   {
    "value": "C",
    "text": "<textarea>"
   },
   {
    "value": "D",
    "text": "<table>"
   }
  ],
  "answer": "ABC",
  "explain": "input、select、textarea 是表单控件；table 是表格标签。",
  "id": "150"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "input 标签中可以使用的 type 值有（ ）",
  "options": [
   {
    "value": "A",
    "text": "password"
   },
   {
    "value": "B",
    "text": "checkbox"
   },
   {
    "value": "C",
    "text": "radio"
   },
   {
    "value": "D",
    "text": "button"
   }
  ],
  "answer": "ABCD",
  "explain": "password、checkbox、radio、button 都是 input 的 type 取值。",
  "id": "151"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "关于超链接，下列说法正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "<a> 标签用于创建超链接"
   },
   {
    "value": "B",
    "text": "href 用于指定链接地址"
   },
   {
    "value": "C",
    "text": "target=\"_blank\" 表示在新窗口打开"
   },
   {
    "value": "D",
    "text": "href 只能填写网页地址，不能填写邮箱"
   }
  ],
  "answer": "ABC",
  "explain": "a 用于创建超链接，href 指定地址，target=\"_blank\" 在新窗口打开；href 还可以写 mailto: 邮箱，D 错误。",
  "id": "152"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "下列属于 position 取值的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "static"
   },
   {
    "value": "B",
    "text": "relative"
   },
   {
    "value": "C",
    "text": "absolute"
   },
   {
    "value": "D",
    "text": "flex"
   }
  ],
  "answer": "ABC",
  "explain": "position 的取值有 static、relative、absolute 等；flex 是 display 的取值。",
  "id": "153"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "关于 relative 定位，下列说法正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "元素相对于自身原来的位置偏移"
   },
   {
    "value": "B",
    "text": "元素仍然占据原来的空间"
   },
   {
    "value": "C",
    "text": "元素会脱离普通文档流"
   },
   {
    "value": "D",
    "text": "可以配合 top、left 等属性使用"
   }
  ],
  "answer": "ABD",
  "explain": "relative 相对自身原位置偏移，仍占据原来的空间，可配合 top/left 使用；不脱离文档流，C 错误。",
  "id": "154"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "关于 absolute 定位，下列说法正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "元素会脱离普通文档流"
   },
   {
    "value": "B",
    "text": "通常相对于最近的已定位祖先元素定位"
   },
   {
    "value": "C",
    "text": "元素仍然占据原来的空间"
   },
   {
    "value": "D",
    "text": "如果没有已定位祖先，会相对于初始包含块定位"
   }
  ],
  "answer": "ABD",
  "explain": "absolute 会脱离文档流，通常相对最近的已定位祖先定位，没有则相对初始包含块；不占原空间，C 错误。",
  "id": "155"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "可以实现水平居中的方法有（ ）",
  "options": [
   {
    "value": "A",
    "text": "给固定宽度的块级元素设置 margin: 0 auto"
   },
   {
    "value": "B",
    "text": "父元素使用 Flex 并设置 justify-content: center"
   },
   {
    "value": "C",
    "text": "给元素设置 text-align: center，使其内部行内内容居中"
   },
   {
    "value": "D",
    "text": "给元素设置 float: left"
   }
  ],
  "answer": "ABC",
  "explain": "margin: 0 auto、Flex 的 justify-content: center、text-align: center 都能实现居中；float: left 不行。",
  "id": "156"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "下列属于 Flex 容器属性的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "justify-content"
   },
   {
    "value": "B",
    "text": "align-items"
   },
   {
    "value": "C",
    "text": "flex-direction"
   },
   {
    "value": "D",
    "text": "grid-template-columns"
   }
  ],
  "answer": "ABC",
  "explain": "justify-content、align-items、flex-direction 是 Flex 容器属性；grid-template-columns 属于 Grid。",
  "id": "157"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "下列属于响应式布局常用技术的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "媒体查询"
   },
   {
    "value": "B",
    "text": "百分比宽度"
   },
   {
    "value": "C",
    "text": "Flex 布局"
   },
   {
    "value": "D",
    "text": "固定像素布局且不设置任何适配规则"
   }
  ],
  "answer": "ABC",
  "explain": "媒体查询、百分比宽度、Flex 布局是响应式常用技术；固定像素且不设适配规则不是。",
  "id": "158"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "下列属于 CSS 文本样式属性的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "color"
   },
   {
    "value": "B",
    "text": "font-size"
   },
   {
    "value": "C",
    "text": "text-align"
   },
   {
    "value": "D",
    "text": "background-color"
   }
  ],
  "answer": "ABC",
  "explain": "color、font-size、text-align 是文本样式属性；background-color 是背景属性。",
  "id": "159"
 },
 {
  "type": "multiple",
  "category": "HTML 及 CSS",
  "question": "关于图片标签，下列说法正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "src 用于指定图片路径"
   },
   {
    "value": "B",
    "text": "alt 用于提供替代文本"
   },
   {
    "value": "C",
    "text": "width 和 height 可以设置图片尺寸"
   },
   {
    "value": "D",
    "text": "图片加载失败时，alt 文本通常不会显示"
   }
  ],
  "answer": "ABC",
  "explain": "src 指定图片路径、alt 提供替代文本、width/height 设置尺寸；图片加载失败时 alt 通常会显示，D 错误。",
  "id": "160"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "下列属于 TypeScript 基础类型的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "string"
   },
   {
    "value": "B",
    "text": "number"
   },
   {
    "value": "C",
    "text": "boolean"
   },
   {
    "value": "D",
    "text": "function"
   }
  ],
  "answer": "ABC",
  "explain": "string、number、boolean 是 TypeScript 基础类型；function 不是基础类型。",
  "id": "161"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "下列关于 any 和 unknown 的说法，正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "any 可以绕过类型检查"
   },
   {
    "value": "B",
    "text": "unknown 不能直接调用方法或访问属性"
   },
   {
    "value": "C",
    "text": "unknown 比 any 更安全"
   },
   {
    "value": "D",
    "text": "any 和 unknown 完全相同"
   }
  ],
  "answer": "ABC",
  "explain": "any 可以绕过类型检查，unknown 不能直接调用方法或访问属性，unknown 更安全；两者并不相同，D 错误。",
  "id": "162"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "下列可以表示 “可能没有值” 的类型有（ ）",
  "options": [
   {
    "value": "A",
    "text": "null"
   },
   {
    "value": "B",
    "text": "undefined"
   },
   {
    "value": "C",
    "text": "never"
   },
   {
    "value": "D",
    "text": "void"
   }
  ],
  "answer": "AB",
  "explain": "null 和 undefined 可以表示“可能没有值”；never 表示不可能发生，void 表示函数无返回值。",
  "id": "163"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "关于联合类型，下列说法正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "string | number 表示可以是字符串或数字"
   },
   {
    "value": "B",
    "text": "联合类型需要收窄后才能使用部分方法"
   },
   {
    "value": "C",
    "text": "可以使用 typeof 进行类型收窄"
   },
   {
    "value": "D",
    "text": "联合类型只能包含两种类型"
   }
  ],
  "answer": "ABC",
  "explain": "联合类型表示“或”的关系，使用部分方法前需收窄，可以用 typeof 收窄；联合类型可包含任意多个类型，D 错误。",
  "id": "164"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "下列属于类型断言写法的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "value as string"
   },
   {
    "value": "B",
    "text": "<string>value"
   },
   {
    "value": "C",
    "text": "value: string"
   },
   {
    "value": "D",
    "text": "string(value)"
   }
  ],
  "answer": "AB",
  "explain": "value as string 和 <string>value 都是类型断言写法；C 是类型注解，D 是函数调用。",
  "id": "165"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "关于接口，下列说法正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "接口可以描述对象结构"
   },
   {
    "value": "B",
    "text": "接口可以包含可选属性"
   },
   {
    "value": "C",
    "text": "接口可以包含只读属性"
   },
   {
    "value": "D",
    "text": "接口可以直接创建实例"
   }
  ],
  "answer": "ABC",
  "explain": "接口可以描述对象结构，可包含可选属性和只读属性；接口不能直接创建实例，D 错误。",
  "id": "166"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "下列关于可选属性的写法，正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "name?: string"
   },
   {
    "value": "B",
    "text": "name: string | undefined"
   },
   {
    "value": "C",
    "text": "name? : string"
   },
   {
    "value": "D",
    "text": "?name: string"
   }
  ],
  "answer": "ABC",
  "explain": "name?: string、name: string | undefined、name? : string 都是合法的可选属性写法；?name 非法，D 错误。",
  "id": "167"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "TypeScript 类的访问修饰符包括（ ）",
  "options": [
   {
    "value": "A",
    "text": "public"
   },
   {
    "value": "B",
    "text": "private"
   },
   {
    "value": "C",
    "text": "protected"
   },
   {
    "value": "D",
    "text": "static"
   }
  ],
  "answer": "ABC",
  "explain": "public、private、protected 是访问修饰符；static 是静态修饰符，不属于访问修饰符。",
  "id": "168"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "关于 readonly，下列说法正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "可以修饰类属性"
   },
   {
    "value": "B",
    "text": "通常在构造函数中初始化"
   },
   {
    "value": "C",
    "text": "初始化后不能重新赋值"
   },
   {
    "value": "D",
    "text": "可以用于限制数组中的元素不可修改"
   }
  ],
  "answer": "ABC",
  "explain": "readonly 可修饰类属性、通常在构造函数中初始化、初始化后不能重新赋值。题库答案为 ABC；补充说明：D 在 TypeScript 中也成立（readonly string[] 即 ReadonlyArray<string>，元素不可修改），若考试遇到可留意。",
  "id": "169"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "下列关于抽象类的说法，正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "使用 abstract 修饰"
   },
   {
    "value": "B",
    "text": "不能直接通过 new 创建实例"
   },
   {
    "value": "C",
    "text": "可以包含抽象方法"
   },
   {
    "value": "D",
    "text": "抽象方法必须有具体实现"
   }
  ],
  "answer": "ABC",
  "explain": "abstract 修饰抽象类，不能直接 new，可包含抽象方法；抽象方法没有具体实现，D 错误。",
  "id": "170"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "关于泛型，下列说法正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "泛型可以提高代码复用性"
   },
   {
    "value": "B",
    "text": "泛型可以保留参数和返回值之间的类型关系"
   },
   {
    "value": "C",
    "text": "泛型可以设置默认类型"
   },
   {
    "value": "D",
    "text": "泛型只能用于函数，不能用于类和接口"
   }
  ],
  "answer": "ABC",
  "explain": "泛型提高代码复用性、保留参数与返回值之间的类型关系、可设置默认类型；泛型可用于函数、类和接口，D 错误。",
  "id": "171"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "下列属于泛型约束写法的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "<T extends string>"
   },
   {
    "value": "B",
    "text": "<T extends number>"
   },
   {
    "value": "C",
    "text": "<T extends { name: string }>"
   },
   {
    "value": "D",
    "text": "<T = string extends number>"
   }
  ],
  "answer": "ABC",
  "explain": "<T extends string>、<T extends number>、<T extends { name: string }> 都是合法的泛型约束；D 语法错误。",
  "id": "172"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "关于函数重载，下列说法正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "可以声明多个同名函数签名"
   },
   {
    "value": "B",
    "text": "必须有兼容所有重载的实现函数"
   },
   {
    "value": "C",
    "text": "重载签名可以包含函数体"
   },
   {
    "value": "D",
    "text": "实现签名需要能够接收所有重载参数"
   }
  ],
  "answer": "ABD",
  "explain": "函数重载可以声明多个同名函数签名，必须有一个兼容所有重载的实现函数，实现签名要能接收所有重载参数；重载签名不能包含函数体，C 错误。",
  "id": "173"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "下列关于剩余参数的说法，正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "使用 ... 表示"
   },
   {
    "value": "B",
    "text": "类型通常写成数组形式"
   },
   {
    "value": "C",
    "text": "必须放在参数列表最后"
   },
   {
    "value": "D",
    "text": "可以出现在普通参数之前"
   }
  ],
  "answer": "ABC",
  "explain": "剩余参数用 ... 表示，类型通常写成数组，必须放在参数列表最后；不能出现在普通参数之前，D 错误。",
  "id": "174"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "关于枚举，下列说法正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "可以定义数字枚举"
   },
   {
    "value": "B",
    "text": "可以定义字符串枚举"
   },
   {
    "value": "C",
    "text": "枚举成员可以有固定值"
   },
   {
    "value": "D",
    "text": "枚举只能在运行时使用，不能用于类型标注"
   }
  ],
  "answer": "ABC",
  "explain": "可以定义数字枚举和字符串枚举，枚举成员可以有固定值；枚举也能用于类型标注，D 错误。",
  "id": "175"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "下列属于 TypeScript 内置工具类型的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "Partial<T>"
   },
   {
    "value": "B",
    "text": "Required<T>"
   },
   {
    "value": "C",
    "text": "Pick<T, K>"
   },
   {
    "value": "D",
    "text": "map<T>"
   }
  ],
  "answer": "ABC",
  "explain": "Partial<T>、Required<T>、Pick<T, K> 都是内置工具类型；map<T> 不是。",
  "id": "176"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "Partial<T> 的作用可以包括（ ）",
  "options": [
   {
    "value": "A",
    "text": "将 T 的所有属性变为可选"
   },
   {
    "value": "B",
    "text": "常用于更新对象部分字段"
   },
   {
    "value": "C",
    "text": "将 T 的属性全部设为必填"
   },
   {
    "value": "D",
    "text": "用于删除 T 的所有属性"
   }
  ],
  "answer": "AB",
  "explain": "Partial<T> 将 T 的所有属性变为可选，常用于更新对象的部分字段；不是设为必填或删除属性。",
  "id": "177"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "关于 keyof，下列说法正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "可以获取类型的属性名联合类型"
   },
   {
    "value": "B",
    "text": "返回值通常是字符串字面量联合类型"
   },
   {
    "value": "C",
    "text": "可以与 Pick 配合使用"
   },
   {
    "value": "D",
    "text": "只能用于数组类型"
   }
  ],
  "answer": "ABC",
  "explain": "keyof 可以获取类型的属性名联合类型，返回值通常是字符串字面量联合类型，可与 Pick 配合使用；不限于数组类型，D 错误。",
  "id": "178"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "下列关于 tsconfig.json 的说法，正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "target 用于指定编译目标版本"
   },
   {
    "value": "B",
    "text": "outDir 用于指定输出目录"
   },
   {
    "value": "C",
    "text": "strict: true 会开启多项严格检查"
   },
   {
    "value": "D",
    "text": "include 用于排除不需要编译的文件"
   }
  ],
  "answer": "ABC",
  "explain": "target 指定编译目标版本，outDir 指定输出目录，strict: true 开启多项严格检查；include 用于包含而非排除文件，D 错误。",
  "id": "179"
 },
 {
  "type": "multiple",
  "category": "TypeScript 重点知识",
  "question": "关于装饰器，下列说法正确的有（ ）",
  "options": [
   {
    "value": "A",
    "text": "可以用于类、方法、属性和参数"
   },
   {
    "value": "B",
    "text": "可以为类或方法增加额外功能"
   },
   {
    "value": "C",
    "text": "使用实验性装饰器时需要开启 experimentalDecorators"
   },
   {
    "value": "D",
    "text": "装饰器只能修改数据，不能影响类的行为"
   }
  ],
  "answer": "ABC",
  "explain": "装饰器可用于类、方法、属性和参数，能为类或方法增加额外功能，使用实验性装饰器需要开启 experimentalDecorators；装饰器能影响类的行为，D 错误。",
  "id": "180"
 }
];
if (typeof module !== 'undefined') module.exports = QUESTIONS;
