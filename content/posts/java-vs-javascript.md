+++
title = "So sánh Java và JavaScript"
date = "2025-10-18T13:00:00+07:00"
draft = false
categories = ["Java", "JavaScript"]
tags = ["java", "javascript", "comparison", "programming"]
+++

## Giới thiệu

Mặc dù có tên gần giống nhau, Java và JavaScript là hai ngôn ngữ lập trình hoàn toàn khác nhau về mục đích, cú pháp và cách sử dụng. Bài viết này sẽ so sánh chi tiết hai ngôn ngữ này.

## Bảng so sánh tổng quan

| Đặc điểm | Java | JavaScript |
|----------|------|------------|
| **Loại ngôn ngữ** | Compiled, Statically typed | Interpreted, Dynamically typed |
| **Môi trường chạy** | JVM (Java Virtual Machine) | Browser, Node.js |
| **Mục đích chính** | Backend, Android, Enterprise | Frontend, Backend (Node.js) |
| **OOP** | Class-based | Prototype-based |
| **Threading** | Multi-threaded | Single-threaded (với event loop) |
| **Typing** | Strong typing | Weak typing |

## So sánh cú pháp

### 1. Khai báo biến

**Java:**
```java
// Phải khai báo kiểu dữ liệu
int age = 25;
String name = "John";
double price = 99.99;
boolean isActive = true;

// Java 10+ có var (type inference)
var message = "Hello"; // Compiler tự suy ra String
```

**JavaScript:**
```javascript
// Không cần khai báo kiểu
let age = 25;
const name = "John";
var price = 99.99;
let isActive = true;

// Dynamic typing - có thể đổi kiểu
age = "25"; // OK trong JavaScript
```

### 2. Hàm/Phương thức

**Java:**
```java
// Phải khai báo kiểu trả về
public class Calculator {
    // Method với kiểu trả về int
    public int add(int a, int b) {
        return a + b;
    }
    
    // Method void (không trả về)
    public void printSum(int a, int b) {
        System.out.println(a + b);
    }
    
    // Static method
    public static int multiply(int a, int b) {
        return a * b;
    }
}

// Sử dụng
Calculator calc = new Calculator();
int result = calc.add(5, 3);
Calculator.multiply(4, 5);
```

**JavaScript:**
```javascript
// Function declaration
function add(a, b) {
    return a + b;
}

// Function expression
const subtract = function(a, b) {
    return a - b;
};

// Arrow function (ES6+)
const multiply = (a, b) => a * b;

// Method trong object
const calculator = {
    add(a, b) {
        return a + b;
    },
    multiply: (a, b) => a * b
};

// Sử dụng
let result = add(5, 3);
calculator.add(5, 3);
```

### 3. Class và Object

**Java:**
```java
// Định nghĩa class
public class Person {
    // Private fields
    private String name;
    private int age;
    
    // Constructor
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    // Getter
    public String getName() {
        return name;
    }
    
    // Setter
    public void setName(String name) {
        this.name = name;
    }
    
    // Method
    public void greet() {
        System.out.println("Hello, I'm " + name);
    }
}

// Sử dụng
Person person = new Person("John", 25);
person.greet();
```

**JavaScript:**
```javascript
// ES6 Class
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    greet() {
        console.log(`Hello, I'm ${this.name}`);
    }
    
    // Getter
    get info() {
        return `${this.name}, ${this.age}`;
    }
    
    // Setter
    set personName(name) {
        this.name = name;
    }
}

// Sử dụng
const person = new Person("John", 25);
person.greet();

// Prototype-based (cách cũ)
function PersonOld(name, age) {
    this.name = name;
    this.age = age;
}

PersonOld.prototype.greet = function() {
    console.log("Hello, I'm " + this.name);
};
```

### 4. Kế thừa

**Java:**
```java
// Base class
public class Animal {
    protected String name;
    
    public Animal(String name) {
        this.name = name;
    }
    
    public void makeSound() {
        System.out.println("Some sound");
    }
}

// Derived class
public class Dog extends Animal {
    public Dog(String name) {
        super(name); // Gọi constructor của parent
    }
    
    @Override
    public void makeSound() {
        System.out.println("Woof!");
    }
    
    public void fetch() {
        System.out.println(name + " is fetching");
    }
}

// Sử dụng
Dog dog = new Dog("Buddy");
dog.makeSound(); // Woof!
dog.fetch();
```

**JavaScript:**
```javascript
// Base class
class Animal {
    constructor(name) {
        this.name = name;
    }
    
    makeSound() {
        console.log("Some sound");
    }
}

// Derived class
class Dog extends Animal {
    constructor(name) {
        super(name); // Gọi constructor của parent
    }
    
    makeSound() {
        console.log("Woof!");
    }
    
    fetch() {
        console.log(`${this.name} is fetching`);
    }
}

// Sử dụng
const dog = new Dog("Buddy");
dog.makeSound(); // Woof!
dog.fetch();
```

### 5. Array/List

**Java:**
```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

// Array (fixed size)
int[] numbers = {1, 2, 3, 4, 5};
String[] names = new String[3];
names[0] = "John";

// ArrayList (dynamic size)
ArrayList<String> list = new ArrayList<>();
list.add("Apple");
list.add("Banana");
list.remove(0);
String first = list.get(0);

// Stream API (Java 8+)
List<Integer> nums = Arrays.asList(1, 2, 3, 4, 5);
List<Integer> doubled = nums.stream()
    .map(n -> n * 2)
    .collect(Collectors.toList());
```

**JavaScript:**
```javascript
// Array (dynamic size)
const numbers = [1, 2, 3, 4, 5];
const names = ["John", "Jane", "Bob"];

// Array methods
numbers.push(6);        // Thêm vào cuối
numbers.pop();          // Xóa cuối
numbers.unshift(0);     // Thêm vào đầu
numbers.shift();        // Xóa đầu

// Higher-order functions
const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
const sum = numbers.reduce((acc, n) => acc + n, 0);

// Destructuring
const [first, second, ...rest] = numbers;
```

### 6. Map/Dictionary

**Java:**
```java
import java.util.HashMap;
import java.util.Map;

// HashMap
Map<String, Integer> scores = new HashMap<>();
scores.put("John", 95);
scores.put("Jane", 88);

// Truy cập
int johnScore = scores.get("John");
boolean hasJohn = scores.containsKey("John");

// Duyệt qua map
for (Map.Entry<String, Integer> entry : scores.entrySet()) {
    System.out.println(entry.getKey() + ": " + entry.getValue());
}

// Java 8+ forEach
scores.forEach((key, value) -> {
    System.out.println(key + ": " + value);
});
```

**JavaScript:**
```javascript
// Object (key-value pairs)
const scores = {
    "John": 95,
    "Jane": 88
};

// Truy cập
const johnScore = scores.John;  // hoặc scores["John"]
const hasJohn = "John" in scores;

// Duyệt qua object
for (let key in scores) {
    console.log(`${key}: ${scores[key]}`);
}

Object.entries(scores).forEach(([key, value]) => {
    console.log(`${key}: ${value}`);
});

// Map object (ES6+)
const map = new Map();
map.set("John", 95);
map.set("Jane", 88);

const johnScore2 = map.get("John");
map.forEach((value, key) => {
    console.log(`${key}: ${value}`);
});
```

### 7. JSON

**Java:**
```java
import com.fasterxml.jackson.databind.ObjectMapper;

// Object to JSON
public class User {
    public String name;
    public int age;
}

User user = new User();
user.name = "John";
user.age = 25;

ObjectMapper mapper = new ObjectMapper();
String json = mapper.writeValueAsString(user);
// {"name":"John","age":25}

// JSON to Object
String jsonString = "{\"name\":\"John\",\"age\":25}";
User user2 = mapper.readValue(jsonString, User.class);
```

**JavaScript:**
```javascript
// Object to JSON
const user = {
    name: "John",
    age: 25
};

const json = JSON.stringify(user);
// '{"name":"John","age":25}'

// JSON to Object
const jsonString = '{"name":"John","age":25}';
const user2 = JSON.parse(jsonString);
```

### 8. Async/Await

**Java (CompletableFuture):**
```java
import java.util.concurrent.CompletableFuture;

public class AsyncExample {
    public static void main(String[] args) {
        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> {
            // Simulated async operation
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
            return "Hello from async";
        });
        
        future.thenAccept(result -> {
            System.out.println(result);
        });
        
        // Chaining
        CompletableFuture<Integer> result = CompletableFuture.supplyAsync(() -> 5)
            .thenApply(n -> n * 2)
            .thenApply(n -> n + 10);
    }
}
```

**JavaScript:**
```javascript
// Promise
function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Hello from async");
        }, 1000);
    });
}

fetchData().then(result => {
    console.log(result);
});

// Async/Await
async function getData() {
    try {
        const result = await fetchData();
        console.log(result);
    } catch (error) {
        console.error(error);
    }
}

getData();

// Chaining
Promise.resolve(5)
    .then(n => n * 2)
    .then(n => n + 10)
    .then(result => console.log(result)); // 20
```

## Exception Handling

**Java:**
```java
public class ExceptionExample {
    public void divide(int a, int b) {
        try {
            int result = a / b;
            System.out.println(result);
        } catch (ArithmeticException e) {
            System.err.println("Cannot divide by zero");
        } finally {
            System.out.println("Cleanup code");
        }
    }
    
    // Checked exception
    public void readFile() throws IOException {
        // Must handle or declare
    }
}
```

**JavaScript:**
```javascript
function divide(a, b) {
    try {
        if (b === 0) {
            throw new Error("Cannot divide by zero");
        }
        return a / b;
    } catch (error) {
        console.error(error.message);
    } finally {
        console.log("Cleanup code");
    }
}

// Async error handling
async function fetchData() {
    try {
        const response = await fetch('url');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error:', error);
    }
}
```

## Khi nào dùng Java?

- **Enterprise applications**: Hệ thống lớn, phức tạp
- **Android development**: Ứng dụng mobile
- **Backend services**: Microservices, REST APIs
- **Big Data**: Hadoop, Spark
- **High performance**: Trading systems, game servers

## Khi nào dùng JavaScript?

- **Web development**: Frontend (React, Vue, Angular)
- **Backend**: Node.js, Express
- **Mobile**: React Native, Ionic
- **Desktop**: Electron
- **Full-stack**: MEAN, MERN stack

## Kết luận

**Java:**
- ✅ Type safety, compile-time error checking
- ✅ Performance cao, multithreading tốt
- ✅ Ecosystem lớn cho enterprise
- ❌ Verbose, code dài
- ❌ Compile time chậm hơn

**JavaScript:**
- ✅ Linh hoạt, dễ học
- ✅ Full-stack với một ngôn ngữ
- ✅ Ecosystem phong phú (npm)
- ❌ Weak typing có thể gây lỗi runtime
- ❌ Callback hell (đã giải quyết bằng async/await)

Cả hai đều là ngôn ngữ mạnh mẽ, việc chọn ngôn ngữ nào phụ thuộc vào dự án và yêu cầu cụ thể!
