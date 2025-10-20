+++
title = "TCP Socket Programming trong Java"
date = "2025-10-20T09:00:00+07:00"
draft = false
categories = ["Java", "Network", "Blog"]
tags = ["java", "tcp", "socket", "networking"]
+++

## Giới thiệu về TCP Socket

TCP (Transmission Control Protocol) là giao thức truyền thông hướng kết nối, đảm bảo dữ liệu được truyền đầy đủ và theo đúng thứ tự. Java cung cấp các class `Socket` và `ServerSocket` để lập trình TCP socket.

## Đặc điểm của TCP

- **Connection-oriented**: Thiết lập kết nối trước khi truyền dữ liệu
- **Reliable**: Đảm bảo dữ liệu đến đích đầy đủ
- **Ordered**: Dữ liệu đến theo đúng thứ tự gửi
- **Error checking**: Kiểm tra lỗi và tự động gửi lại
- **Flow control**: Điều khiển tốc độ truyền

## Kiến trúc Client-Server

```
Client                    Server
  |                         |
  |---- Connect -------->   | (Listening on port)
  |<--- Accept ----------   |
  |                         |
  |---- Send Data ------>   |
  |<--- Send Data -------   |
  |                         |
  |---- Close ---------->   |
  |<--- Close -----------   |
```

## Tạo TCP Server đơn giản

### Server lắng nghe trên port 8080

```java
import java.io.*;
import java.net.*;

public class SimpleTCPServer {
    public static void main(String[] args) {
        int port = 8080;
        
        try (ServerSocket serverSocket = new ServerSocket(port)) {
            System.out.println("Server đang lắng nghe trên port " + port);
            
            // Chấp nhận kết nối từ client
            Socket clientSocket = serverSocket.accept();
            System.out.println("Client đã kết nối: " + clientSocket.getInetAddress());
            
            // Tạo input/output stream
            BufferedReader in = new BufferedReader(
                new InputStreamReader(clientSocket.getInputStream())
            );
            PrintWriter out = new PrintWriter(
                clientSocket.getOutputStream(), true
            );
            
            // Đọc dữ liệu từ client
            String message = in.readLine();
            System.out.println("Nhận từ client: " + message);
            
            // Gửi phản hồi
            out.println("Server nhận được: " + message);
            
            // Đóng kết nối
            clientSocket.close();
            
        } catch (IOException e) {
            System.err.println("Lỗi server: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
```

## Tạo TCP Client

### Client kết nối đến server

```java
import java.io.*;
import java.net.*;

public class SimpleTCPClient {
    public static void main(String[] args) {
        String hostname = "localhost";
        int port = 8080;
        
        try (Socket socket = new Socket(hostname, port)) {
            System.out.println("Đã kết nối đến server");
            
            // Tạo input/output stream
            PrintWriter out = new PrintWriter(
                socket.getOutputStream(), true
            );
            BufferedReader in = new BufferedReader(
                new InputStreamReader(socket.getInputStream())
            );
            
            // Gửi dữ liệu đến server
            String message = "Xin chào server!";
            out.println(message);
            System.out.println("Đã gửi: " + message);
            
            // Nhận phản hồi từ server
            String response = in.readLine();
            System.out.println("Nhận từ server: " + response);
            
        } catch (UnknownHostException e) {
            System.err.println("Không tìm thấy host: " + hostname);
        } catch (IOException e) {
            System.err.println("Lỗi I/O: " + e.getMessage());
        }
    }
}
```

## Server xử lý nhiều client (Multi-threaded)

### Server với thread pool

```java
import java.io.*;
import java.net.*;
import java.util.concurrent.*;

public class MultiThreadedServer {
    private static final int PORT = 8080;
    private static final int MAX_CLIENTS = 10;
    
    public static void main(String[] args) {
        ExecutorService executor = Executors.newFixedThreadPool(MAX_CLIENTS);
        
        try (ServerSocket serverSocket = new ServerSocket(PORT)) {
            System.out.println("Server đang chạy trên port " + PORT);
            
            while (true) {
                Socket clientSocket = serverSocket.accept();
                System.out.println("Client mới: " + clientSocket.getInetAddress());
                
                // Xử lý client trong thread riêng
                executor.submit(new ClientHandler(clientSocket));
            }
            
        } catch (IOException e) {
            System.err.println("Lỗi server: " + e.getMessage());
        } finally {
            executor.shutdown();
        }
    }
}

class ClientHandler implements Runnable {
    private Socket socket;
    
    public ClientHandler(Socket socket) {
        this.socket = socket;
    }
    
    @Override
    public void run() {
        try (
            BufferedReader in = new BufferedReader(
                new InputStreamReader(socket.getInputStream())
            );
            PrintWriter out = new PrintWriter(
                socket.getOutputStream(), true
            )
        ) {
            String message;
            while ((message = in.readLine()) != null) {
                System.out.println("Nhận: " + message);
                
                // Echo back
                out.println("Echo: " + message);
                
                // Thoát nếu nhận "bye"
                if ("bye".equalsIgnoreCase(message.trim())) {
                    break;
                }
            }
            
        } catch (IOException e) {
            System.err.println("Lỗi xử lý client: " + e.getMessage());
        } finally {
            try {
                socket.close();
            } catch (IOException e) {
                e.printStackTrace();
            }
        }
    }
}
```

## Chat Client với GUI đơn giản

```java
import java.io.*;
import java.net.*;
import java.util.Scanner;

public class ChatClient {
    private Socket socket;
    private BufferedReader in;
    private PrintWriter out;
    
    public ChatClient(String hostname, int port) throws IOException {
        socket = new Socket(hostname, port);
        in = new BufferedReader(new InputStreamReader(socket.getInputStream()));
        out = new PrintWriter(socket.getOutputStream(), true);
        
        System.out.println("Kết nối thành công đến " + hostname + ":" + port);
    }
    
    public void startChat() {
        // Thread đọc tin nhắn từ server
        Thread readerThread = new Thread(() -> {
            try {
                String message;
                while ((message = in.readLine()) != null) {
                    System.out.println("Server: " + message);
                }
            } catch (IOException e) {
                System.err.println("Mất kết nối server");
            }
        });
        readerThread.start();
        
        // Thread gửi tin nhắn đến server
        Scanner scanner = new Scanner(System.in);
        while (true) {
            System.out.print("Bạn: ");
            String message = scanner.nextLine();
            out.println(message);
            
            if ("quit".equalsIgnoreCase(message)) {
                break;
            }
        }
        
        close();
    }
    
    public void close() {
        try {
            socket.close();
            System.out.println("Đã đóng kết nối");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    public static void main(String[] args) {
        try {
            ChatClient client = new ChatClient("localhost", 8080);
            client.startChat();
        } catch (IOException e) {
            System.err.println("Không thể kết nối: " + e.getMessage());
        }
    }
}
```

## Xử lý Exception và Timeout

### Thiết lập timeout cho socket

```java
import java.io.*;
import java.net.*;

public class SocketWithTimeout {
    public static void main(String[] args) {
        try {
            Socket socket = new Socket();
            
            // Timeout 5 giây cho việc kết nối
            socket.connect(new InetSocketAddress("localhost", 8080), 5000);
            
            // Timeout 3 giây cho việc đọc dữ liệu
            socket.setSoTimeout(3000);
            
            BufferedReader in = new BufferedReader(
                new InputStreamReader(socket.getInputStream())
            );
            
            try {
                String data = in.readLine();
                System.out.println("Nhận: " + data);
            } catch (SocketTimeoutException e) {
                System.err.println("Timeout khi đọc dữ liệu");
            }
            
            socket.close();
            
        } catch (SocketTimeoutException e) {
            System.err.println("Timeout khi kết nối");
        } catch (IOException e) {
            System.err.println("Lỗi I/O: " + e.getMessage());
        }
    }
}
```

## File Transfer qua TCP Socket

### Server nhận file

```java
import java.io.*;
import java.net.*;

public class FileServer {
    public static void main(String[] args) {
        int port = 8080;
        
        try (ServerSocket serverSocket = new ServerSocket(port)) {
            System.out.println("File server đang chạy...");
            
            Socket socket = serverSocket.accept();
            System.out.println("Client đã kết nối");
            
            // Nhận tên file
            DataInputStream dis = new DataInputStream(socket.getInputStream());
            String fileName = dis.readUTF();
            long fileSize = dis.readLong();
            
            System.out.println("Nhận file: " + fileName + " (" + fileSize + " bytes)");
            
            // Nhận nội dung file
            FileOutputStream fos = new FileOutputStream("received_" + fileName);
            byte[] buffer = new byte[4096];
            int bytesRead;
            long totalRead = 0;
            
            while (totalRead < fileSize && (bytesRead = dis.read(buffer)) != -1) {
                fos.write(buffer, 0, bytesRead);
                totalRead += bytesRead;
                System.out.printf("Đã nhận: %.2f%%\n", (totalRead * 100.0 / fileSize));
            }
            
            fos.close();
            socket.close();
            
            System.out.println("Nhận file hoàn tất!");
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
```

### Client gửi file

```java
import java.io.*;
import java.net.*;

public class FileClient {
    public static void main(String[] args) {
        String hostname = "localhost";
        int port = 8080;
        String filePath = "test.txt";
        
        try {
            Socket socket = new Socket(hostname, port);
            File file = new File(filePath);
            
            if (!file.exists()) {
                System.err.println("File không tồn tại!");
                return;
            }
            
            DataOutputStream dos = new DataOutputStream(socket.getOutputStream());
            FileInputStream fis = new FileInputStream(file);
            
            // Gửi tên file và kích thước
            dos.writeUTF(file.getName());
            dos.writeLong(file.length());
            
            System.out.println("Đang gửi file: " + file.getName());
            
            // Gửi nội dung file
            byte[] buffer = new byte[4096];
            int bytesRead;
            long totalSent = 0;
            
            while ((bytesRead = fis.read(buffer)) != -1) {
                dos.write(buffer, 0, bytesRead);
                totalSent += bytesRead;
                System.out.printf("Đã gửi: %.2f%%\n", (totalSent * 100.0 / file.length()));
            }
            
            fis.close();
            dos.flush();
            socket.close();
            
            System.out.println("Gửi file hoàn tất!");
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
```

## Best Practices

### 1. Luôn đóng resource
```java
try (Socket socket = new Socket(hostname, port)) {
    // Code xử lý
} catch (IOException e) {
    e.printStackTrace();
}
```

### 2. Xử lý timeout
```java
socket.setSoTimeout(5000); // 5 giây
socket.connect(address, 3000); // 3 giây
```

### 3. Buffer size hợp lý
```java
// Đọc/ghi file
byte[] buffer = new byte[4096];

// Text data
BufferedReader/BufferedWriter
```

### 4. Thread pool cho server
```java
ExecutorService executor = Executors.newFixedThreadPool(10);
```

### 5. Graceful shutdown
```java
socket.shutdownInput();  // Đóng input stream
socket.shutdownOutput(); // Đóng output stream
socket.close();          // Đóng socket
```

## Kết luận

TCP Socket Programming là nền tảng cho hầu hết các ứng dụng mạng. Java cung cấp API đơn giản và mạnh mẽ để xây dựng các ứng dụng client-server. Hiểu rõ cách hoạt động của TCP socket sẽ giúp bạn xây dựng các ứng dụng mạng hiệu quả và đáng tin cậy.

## Tài liệu tham khảo

- [Java Socket Documentation](https://docs.oracle.com/javase/8/docs/api/java/net/Socket.html)
- [Java ServerSocket Documentation](https://docs.oracle.com/javase/8/docs/api/java/net/ServerSocket.html)
- [TCP Protocol RFC 793](https://tools.ietf.org/html/rfc793)
