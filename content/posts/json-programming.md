+++
title = "JSON trong lập trình mạng"
date = "2025-10-18T14:00:00+07:00"
draft = false
categories = ["Programming", "Data Format"]
tags = ["json", "java", "javascript", "api", "data"]
+++

## Giới thiệu về JSON

JSON (JavaScript Object Notation) là một định dạng trao đổi dữ liệu nhẹ, dễ đọc và dễ viết. JSON đã trở thành chuẩn de facto cho việc trao đổi dữ liệu giữa client và server trong các ứng dụng web hiện đại.

## Cú pháp JSON

### Kiểu dữ liệu cơ bản

```json
{
  "string": "Hello World",
  "number": 42,
  "float": 3.14,
  "boolean": true,
  "null": null,
  "array": [1, 2, 3, 4, 5],
  "object": {
    "key": "value"
  }
}
```

### Ví dụ phức tạp hơn

```json
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "isActive": true,
    "roles": ["admin", "user"],
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "country": "USA",
      "zipCode": "10001"
    },
    "metadata": null
  }
}
```

## JSON trong JavaScript

### Parse JSON (String → Object)

```javascript
// JSON string
const jsonString = '{"name":"John","age":30,"city":"New York"}';

// Parse thành object
const obj = JSON.parse(jsonString);
console.log(obj.name); // "John"
console.log(obj.age);  // 30

// Parse array
const jsonArray = '[1, 2, 3, 4, 5]';
const arr = JSON.parse(jsonArray);
console.log(arr[0]); // 1
```

### Stringify (Object → JSON String)

```javascript
// Object to JSON
const user = {
    name: "John",
    age: 30,
    city: "New York"
};

const jsonString = JSON.stringify(user);
console.log(jsonString);
// '{"name":"John","age":30,"city":"New York"}'

// Pretty print với indent
const prettyJson = JSON.stringify(user, null, 2);
console.log(prettyJson);
/*
{
  "name": "John",
  "age": 30,
  "city": "New York"
}
*/
```

### Xử lý JSON phức tạp

```javascript
const data = {
    users: [
        {
            id: 1,
            name: "John",
            email: "john@example.com",
            posts: [
                { id: 101, title: "First Post", likes: 10 },
                { id: 102, title: "Second Post", likes: 25 }
            ]
        },
        {
            id: 2,
            name: "Jane",
            email: "jane@example.com",
            posts: [
                { id: 201, title: "Jane's Post", likes: 15 }
            ]
        }
    ]
};

// Convert to JSON
const json = JSON.stringify(data, null, 2);

// Parse back
const parsed = JSON.parse(json);

// Truy cập dữ liệu
parsed.users.forEach(user => {
    console.log(`User: ${user.name}`);
    user.posts.forEach(post => {
        console.log(`  - ${post.title} (${post.likes} likes)`);
    });
});
```

### Replacer và Reviver functions

```javascript
// Replacer - filter/modify khi stringify
const user = {
    name: "John",
    password: "secret123",
    age: 30
};

// Loại bỏ password
const json = JSON.stringify(user, (key, value) => {
    if (key === "password") return undefined;
    return value;
});
console.log(json); // {"name":"John","age":30}

// Reviver - modify khi parse
const jsonString = '{"name":"John","birthDate":"2000-01-01"}';
const obj = JSON.parse(jsonString, (key, value) => {
    if (key === "birthDate") {
        return new Date(value);
    }
    return value;
});
console.log(obj.birthDate instanceof Date); // true
```

## JSON trong Java

### Sử dụng Jackson Library

**Thêm dependency (Maven):**

```xml
<dependency>
    <groupId>com.fasterxml.jackson.core</groupId>
    <artifactId>jackson-databind</artifactId>
    <version>2.15.0</version>
</dependency>
```

### Object to JSON

```java
import com.fasterxml.jackson.databind.ObjectMapper;

public class User {
    private String name;
    private int age;
    private String email;
    
    // Constructors, getters, setters
    public User() {}
    
    public User(String name, int age, String email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    
    // Getters and Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
}

// Convert to JSON
public class JsonExample {
    public static void main(String[] args) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        
        User user = new User("John", 30, "john@example.com");
        
        // Object to JSON string
        String json = mapper.writeValueAsString(user);
        System.out.println(json);
        // {"name":"John","age":30,"email":"john@example.com"}
        
        // Pretty print
        String prettyJson = mapper.writerWithDefaultPrettyPrinter()
                                  .writeValueAsString(user);
        System.out.println(prettyJson);
    }
}
```

### JSON to Object

```java
public class JsonParseExample {
    public static void main(String[] args) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        
        String json = "{\"name\":\"John\",\"age\":30,\"email\":\"john@example.com\"}";
        
        // JSON to Object
        User user = mapper.readValue(json, User.class);
        System.out.println(user.getName()); // John
        System.out.println(user.getAge());  // 30
    }
}
```

### Làm việc với List và Map

```java
import com.fasterxml.jackson.core.type.TypeReference;
import java.util.*;

public class JsonCollectionExample {
    public static void main(String[] args) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        
        // List to JSON
        List<User> users = Arrays.asList(
            new User("John", 30, "john@example.com"),
            new User("Jane", 25, "jane@example.com")
        );
        
        String jsonArray = mapper.writeValueAsString(users);
        System.out.println(jsonArray);
        
        // JSON to List
        String jsonList = "[{\"name\":\"John\",\"age\":30},{\"name\":\"Jane\",\"age\":25}]";
        List<User> userList = mapper.readValue(jsonList, 
            new TypeReference<List<User>>(){});
        
        // Map to JSON
        Map<String, Object> map = new HashMap<>();
        map.put("name", "John");
        map.put("age", 30);
        map.put("scores", Arrays.asList(85, 90, 95));
        
        String jsonMap = mapper.writeValueAsString(map);
        System.out.println(jsonMap);
        
        // JSON to Map
        String jsonString = "{\"name\":\"John\",\"age\":30}";
        Map<String, Object> resultMap = mapper.readValue(jsonString,
            new TypeReference<Map<String, Object>>(){});
    }
}
```

### Annotations

```java
import com.fasterxml.jackson.annotation.*;
import java.util.Date;

public class UserWithAnnotations {
    @JsonProperty("user_name")
    private String name;
    
    @JsonIgnore
    private String password;
    
    @JsonFormat(pattern = "yyyy-MM-dd")
    private Date birthDate;
    
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String middleName;
    
    // Getters and setters
}

// Sử dụng
ObjectMapper mapper = new ObjectMapper();
UserWithAnnotations user = new UserWithAnnotations();
user.setName("John");
user.setPassword("secret");
user.setBirthDate(new Date());

String json = mapper.writeValueAsString(user);
// password sẽ bị ignore
// name sẽ hiển thị là "user_name"
// birthDate sẽ format theo pattern
```

### Sử dụng Gson (Google)

**Thêm dependency:**

```xml
<dependency>
    <groupId>com.google.code.gson</groupId>
    <artifactId>gson</artifactId>
    <version>2.10.1</version>
</dependency>
```

**Code:**

```java
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;

public class GsonExample {
    public static void main(String[] args) {
        Gson gson = new Gson();
        
        // Object to JSON
        User user = new User("John", 30, "john@example.com");
        String json = gson.toJson(user);
        System.out.println(json);
        
        // JSON to Object
        String jsonString = "{\"name\":\"John\",\"age\":30,\"email\":\"john@example.com\"}";
        User parsedUser = gson.fromJson(jsonString, User.class);
        
        // Pretty printing
        Gson prettyGson = new GsonBuilder()
            .setPrettyPrinting()
            .create();
        String prettyJson = prettyGson.toJson(user);
        System.out.println(prettyJson);
    }
}
```

## REST API với JSON

### JavaScript Fetch với JSON

```javascript
// GET request
async function getUsers() {
    try {
        const response = await fetch('https://api.example.com/users');
        const users = await response.json(); // Parse JSON
        console.log(users);
    } catch (error) {
        console.error('Error:', error);
    }
}

// POST request với JSON
async function createUser(userData) {
    try {
        const response = await fetch('https://api.example.com/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData) // Object to JSON
        });
        
        const result = await response.json();
        console.log('Created user:', result);
    } catch (error) {
        console.error('Error:', error);
    }
}

// Sử dụng
createUser({
    name: 'John Doe',
    email: 'john@example.com',
    age: 30
});
```

### Java HTTP Client với JSON

```java
import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.URI;
import java.net.http.*;

public class HttpJsonExample {
    public static void main(String[] args) throws Exception {
        HttpClient client = HttpClient.newHttpClient();
        ObjectMapper mapper = new ObjectMapper();
        
        // GET request
        HttpRequest getRequest = HttpRequest.newBuilder()
            .uri(URI.create("https://jsonplaceholder.typicode.com/users/1"))
            .GET()
            .build();
        
        HttpResponse<String> response = client.send(getRequest, 
            HttpResponse.BodyHandlers.ofString());
        
        User user = mapper.readValue(response.body(), User.class);
        System.out.println("User: " + user.getName());
        
        // POST request
        User newUser = new User("John", 30, "john@example.com");
        String jsonBody = mapper.writeValueAsString(newUser);
        
        HttpRequest postRequest = HttpRequest.newBuilder()
            .uri(URI.create("https://jsonplaceholder.typicode.com/users"))
            .header("Content-Type", "application/json")
            .POST(HttpRequest.BodyPublishers.ofString(jsonBody))
            .build();
        
        HttpResponse<String> postResponse = client.send(postRequest,
            HttpResponse.BodyHandlers.ofString());
        
        System.out.println("Response: " + postResponse.body());
    }
}
```

## Validation và Error Handling

### JavaScript

```javascript
function parseJSON(jsonString) {
    try {
        const obj = JSON.parse(jsonString);
        
        // Validate structure
        if (!obj.name || typeof obj.name !== 'string') {
            throw new Error('Invalid name');
        }
        
        if (!obj.age || typeof obj.age !== 'number') {
            throw new Error('Invalid age');
        }
        
        return obj;
    } catch (error) {
        console.error('JSON parsing error:', error.message);
        return null;
    }
}

// Sử dụng
const validJson = '{"name":"John","age":30}';
const invalidJson = '{"name":"John","age":"thirty"}';

parseJSON(validJson);    // OK
parseJSON(invalidJson);  // Error: Invalid age
```

### Java

```java
import com.fasterxml.jackson.databind.ObjectMapper;
import javax.validation.constraints.*;

public class ValidatedUser {
    @NotBlank(message = "Name is required")
    private String name;
    
    @Min(value = 0, message = "Age must be positive")
    @Max(value = 150, message = "Age must be less than 150")
    private int age;
    
    @Email(message = "Email should be valid")
    private String email;
    
    // Getters and setters
}

public class JsonValidationExample {
    public static void main(String[] args) {
        try {
            ObjectMapper mapper = new ObjectMapper();
            String json = "{\"name\":\"\",\"age\":-5,\"email\":\"invalid\"}";
            
            ValidatedUser user = mapper.readValue(json, ValidatedUser.class);
            
            // Validate
            ValidatorFactory factory = Validation.buildDefaultValidatorFactory();
            Validator validator = factory.getValidator();
            Set<ConstraintViolation<ValidatedUser>> violations = 
                validator.validate(user);
            
            if (!violations.isEmpty()) {
                for (ConstraintViolation<ValidatedUser> violation : violations) {
                    System.out.println(violation.getMessage());
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```

## Best Practices

1. **Luôn validate JSON data** trước khi sử dụng
2. **Xử lý errors** khi parse JSON
3. **Sử dụng TypeScript** để có type safety trong JavaScript
4. **Tránh circular references** khi stringify objects
5. **Cẩn thận với sensitive data** (passwords, tokens) trong JSON
6. **Compress JSON** cho large payloads
7. **Use proper content-type** header: `application/json`

## Kết luận

JSON là định dạng dữ liệu phổ biến nhất cho:
- REST APIs
- Configuration files
- Data storage
- Inter-process communication

Cả Java và JavaScript đều có hỗ trợ tốt cho JSON, với nhiều thư viện mạnh mẽ để serialize/deserialize dữ liệu!
