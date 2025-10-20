+++
title = "HTTP Request trong Java"
date = "2025-10-18T09:00:00+07:00"
draft = false
categories = ["Java", "Network"]
tags = ["java", "http", "networking", "api"]
+++

## Giới thiệu về HTTP Request trong Java

HTTP (HyperText Transfer Protocol) là giao thức cơ bản để truyền tải dữ liệu trên web. Java cung cấp nhiều cách để thực hiện HTTP request, từ các thư viện cơ bản đến các thư viện hiện đại.

## Các phương thức HTTP cơ bản

- **GET**: Lấy dữ liệu từ server
- **POST**: Gửi dữ liệu tới server
- **PUT**: Cập nhật dữ liệu
- **DELETE**: Xóa dữ liệu

## Cách 1: Sử dụng HttpURLConnection (Java cơ bản)

### GET Request

```java
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;

public class HttpGetExample {
    public static void main(String[] args) {
        try {
            // Tạo URL object
            URL url = new URL("https://jsonplaceholder.typicode.com/posts/1");
            
            // Mở connection
            HttpURLConnection connection = (HttpURLConnection) url.openConnection();
            
            // Thiết lập phương thức GET
            connection.setRequestMethod("GET");
            
            // Thiết lập timeout
            connection.setConnectTimeout(5000);
            connection.setReadTimeout(5000);
            
            // Lấy response code
            int responseCode = connection.getResponseCode();
            System.out.println("Response Code: " + responseCode);
            
            // Đọc response
            if (responseCode == HttpURLConnection.HTTP_OK) {
                BufferedReader in = new BufferedReader(
                    new InputStreamReader(connection.getInputStream())
                );
                String inputLine;
                StringBuilder response = new StringBuilder();
                
                while ((inputLine = in.readLine()) != null) {
                    response.append(inputLine);
                }
                in.close();
                
                // In kết quả
                System.out.println("Response: " + response.toString());
            } else {
                System.out.println("GET request failed");
            }
            
            connection.disconnect();
            
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```

### POST Request

```java
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

public class HttpPostExample {
    public static void main(String[] args) {
        try {
            URL url = new URL("https://jsonplaceholder.typicode.com/posts");
            HttpURLConnection connection = (HttpURLConnection) url.openConnection();
            
            // Thiết lập phương thức POST
            connection.setRequestMethod("POST");
            connection.setRequestProperty("Content-Type", "application/json");
            connection.setDoOutput(true);
            
            // Tạo JSON data
            String jsonInputString = "{"
                + "\"title\": \"foo\","
                + "\"body\": \"bar\","
                + "\"userId\": 1"
                + "}";
            
            // Gửi request body
            try (OutputStream os = connection.getOutputStream()) {
                byte[] input = jsonInputString.getBytes("utf-8");
                os.write(input, 0, input.length);
            }
            
            // Đọc response
            int responseCode = connection.getResponseCode();
            System.out.println("Response Code: " + responseCode);
            
            if (responseCode == HttpURLConnection.HTTP_CREATED || 
                responseCode == HttpURLConnection.HTTP_OK) {
                BufferedReader in = new BufferedReader(
                    new InputStreamReader(connection.getInputStream())
                );
                String inputLine;
                StringBuilder response = new StringBuilder();
                
                while ((inputLine = in.readLine()) != null) {
                    response.append(inputLine);
                }
                in.close();
                
                System.out.println("Response: " + response.toString());
            }
            
            connection.disconnect();
            
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```

## Cách 2: Sử dụng HttpClient (Java 11+)

HttpClient được giới thiệu từ Java 11, cung cấp API hiện đại và dễ sử dụng hơn.

### GET Request với HttpClient

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

public class HttpClientGetExample {
    public static void main(String[] args) {
        try {
            // Tạo HttpClient
            HttpClient client = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(10))
                .build();
            
            // Tạo HttpRequest
            HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("https://jsonplaceholder.typicode.com/posts/1"))
                .GET()
                .timeout(Duration.ofSeconds(10))
                .header("Accept", "application/json")
                .build();
            
            // Gửi request và nhận response
            HttpResponse<String> response = client.send(
                request, 
                HttpResponse.BodyHandlers.ofString()
            );
            
            // In kết quả
            System.out.println("Status Code: " + response.statusCode());
            System.out.println("Response Body: " + response.body());
            
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```

### POST Request với HttpClient

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpRequest.BodyPublishers;
import java.net.http.HttpResponse;

public class HttpClientPostExample {
    public static void main(String[] args) {
        try {
            HttpClient client = HttpClient.newHttpClient();
            
            String jsonData = "{"
                + "\"title\": \"Java HttpClient\","
                + "\"body\": \"This is a POST request\","
                + "\"userId\": 1"
                + "}";
            
            HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("https://jsonplaceholder.typicode.com/posts"))
                .POST(BodyPublishers.ofString(jsonData))
                .header("Content-Type", "application/json")
                .build();
            
            HttpResponse<String> response = client.send(
                request,
                HttpResponse.BodyHandlers.ofString()
            );
            
            System.out.println("Status Code: " + response.statusCode());
            System.out.println("Response: " + response.body());
            
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```

## Xử lý Response Headers

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class ResponseHeadersExample {
    public static void main(String[] args) {
        try {
            HttpClient client = HttpClient.newHttpClient();
            
            HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("https://jsonplaceholder.typicode.com/posts/1"))
                .build();
            
            HttpResponse<String> response = client.send(
                request,
                HttpResponse.BodyHandlers.ofString()
            );
            
            // In tất cả headers
            System.out.println("Headers:");
            response.headers().map().forEach((key, values) -> {
                System.out.println(key + ": " + values);
            });
            
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```

## Kết luận

- **HttpURLConnection**: Phù hợp với Java 8 trở xuống, code dài dòng hơn
- **HttpClient**: Modern API (Java 11+), dễ sử dụng, hỗ trợ async
- Nên xử lý exceptions và timeout để tránh ứng dụng bị treo
- Luôn đóng kết nối sau khi sử dụng

Trong bài tiếp theo, chúng ta sẽ tìm hiểu về REST API với Spring Boot!
