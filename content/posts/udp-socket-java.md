+++
title = "UDP Socket Programming trong Java"
date = "2025-10-20T10:00:00+07:00"
draft = false
categories = ["Java", "Network", "Blog"]
tags = ["java", "udp", "socket", "networking", "datagram"]
+++

## Giới thiệu về UDP

UDP (User Datagram Protocol) là giao thức truyền thông không hướng kết nối, không đảm bảo dữ liệu đến đích. Tuy nhiên, UDP nhanh hơn TCP và phù hợp cho các ứng dụng cần tốc độ cao như streaming, gaming, VoIP.

## So sánh TCP vs UDP

| Đặc điểm | TCP | UDP |
|----------|-----|-----|
| **Kết nối** | Hướng kết nối | Không kết nối |
| **Độ tin cậy** | Đảm bảo | Không đảm bảo |
| **Thứ tự** | Đúng thứ tự | Không đảm bảo |
| **Tốc độ** | Chậm hơn | Nhanh hơn |
| **Overhead** | Cao | Thấp |
| **Use cases** | HTTP, FTP, Email | Streaming, Gaming, DNS |

## Đặc điểm của UDP

- **Connectionless**: Không cần thiết lập kết nối
- **Fast**: Tốc độ cao, độ trễ thấp
- **No guarantee**: Không đảm bảo gói tin đến đích
- **No ordering**: Gói tin có thể đến không đúng thứ tự
- **Lightweight**: Header nhỏ (8 bytes)
- **Broadcasting**: Hỗ trợ broadcast và multicast

## Cấu trúc UDP Datagram

```
UDP Header (8 bytes):
+-------------------+-------------------+
| Source Port (2)   | Dest Port (2)     |
+-------------------+-------------------+
| Length (2)        | Checksum (2)      |
+-------------------+-------------------+
| Data (variable length)                |
+---------------------------------------+
```

## UDP Server cơ bản

### Server nhận datagram

```java
import java.net.*;
import java.io.*;

public class UDPServer {
    public static void main(String[] args) {
        int port = 9876;
        
        try (DatagramSocket socket = new DatagramSocket(port)) {
            System.out.println("UDP Server đang lắng nghe trên port " + port);
            
            byte[] receiveBuffer = new byte[1024];
            
            while (true) {
                // Tạo datagram packet để nhận dữ liệu
                DatagramPacket receivePacket = new DatagramPacket(
                    receiveBuffer, 
                    receiveBuffer.length
                );
                
                // Nhận datagram từ client
                socket.receive(receivePacket);
                
                // Lấy thông tin
                String message = new String(
                    receivePacket.getData(), 
                    0, 
                    receivePacket.getLength()
                );
                InetAddress clientAddress = receivePacket.getAddress();
                int clientPort = receivePacket.getPort();
                
                System.out.println("Nhận từ " + clientAddress + ":" + clientPort);
                System.out.println("Nội dung: " + message);
                
                // Gửi phản hồi
                String response = "Server nhận được: " + message;
                byte[] sendData = response.getBytes();
                
                DatagramPacket sendPacket = new DatagramPacket(
                    sendData,
                    sendData.length,
                    clientAddress,
                    clientPort
                );
                
                socket.send(sendPacket);
                System.out.println("Đã gửi phản hồi");
            }
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
```

## UDP Client cơ bản

### Client gửi datagram

```java
import java.net.*;
import java.io.*;

public class UDPClient {
    public static void main(String[] args) {
        String hostname = "localhost";
        int port = 9876;
        
        try (DatagramSocket socket = new DatagramSocket()) {
            
            InetAddress serverAddress = InetAddress.getByName(hostname);
            
            // Chuẩn bị dữ liệu gửi
            String message = "Hello UDP Server!";
            byte[] sendData = message.getBytes();
            
            // Tạo datagram packet
            DatagramPacket sendPacket = new DatagramPacket(
                sendData,
                sendData.length,
                serverAddress,
                port
            );
            
            // Gửi datagram
            socket.send(sendPacket);
            System.out.println("Đã gửi: " + message);
            
            // Nhận phản hồi
            byte[] receiveBuffer = new byte[1024];
            DatagramPacket receivePacket = new DatagramPacket(
                receiveBuffer,
                receiveBuffer.length
            );
            
            // Timeout 5 giây
            socket.setSoTimeout(5000);
            
            socket.receive(receivePacket);
            
            String response = new String(
                receivePacket.getData(),
                0,
                receivePacket.getLength()
            );
            
            System.out.println("Nhận phản hồi: " + response);
            
        } catch (SocketTimeoutException e) {
            System.err.println("Timeout: Không nhận được phản hồi");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
```

## Echo Server/Client

### Echo Server xử lý nhiều client

```java
import java.net.*;
import java.io.*;
import java.util.concurrent.*;

public class UDPEchoServer {
    private static final int PORT = 9876;
    private static final int BUFFER_SIZE = 1024;
    
    public static void main(String[] args) {
        ExecutorService executor = Executors.newFixedThreadPool(10);
        
        try (DatagramSocket socket = new DatagramSocket(PORT)) {
            System.out.println("UDP Echo Server đang chạy trên port " + PORT);
            
            while (true) {
                byte[] buffer = new byte[BUFFER_SIZE];
                DatagramPacket packet = new DatagramPacket(buffer, buffer.length);
                
                socket.receive(packet);
                
                // Xử lý trong thread riêng
                executor.submit(() -> handlePacket(socket, packet));
            }
            
        } catch (IOException e) {
            e.printStackTrace();
        } finally {
            executor.shutdown();
        }
    }
    
    private static void handlePacket(DatagramSocket socket, DatagramPacket packet) {
        try {
            String message = new String(packet.getData(), 0, packet.getLength());
            System.out.println("Echo: " + message);
            
            // Echo back
            socket.send(new DatagramPacket(
                packet.getData(),
                packet.getLength(),
                packet.getAddress(),
                packet.getPort()
            ));
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
```

## Chat Application với UDP

### UDP Chat Client

```java
import java.net.*;
import java.io.*;
import java.util.Scanner;

public class UDPChatClient {
    private DatagramSocket socket;
    private InetAddress serverAddress;
    private int serverPort;
    private String username;
    
    public UDPChatClient(String hostname, int port, String username) throws IOException {
        this.socket = new DatagramSocket();
        this.serverAddress = InetAddress.getByName(hostname);
        this.serverPort = port;
        this.username = username;
        
        System.out.println("Chat client đã khởi động");
    }
    
    public void startChat() {
        // Thread nhận tin nhắn
        Thread receiveThread = new Thread(() -> {
            byte[] buffer = new byte[1024];
            
            while (true) {
                try {
                    DatagramPacket packet = new DatagramPacket(buffer, buffer.length);
                    socket.receive(packet);
                    
                    String message = new String(packet.getData(), 0, packet.getLength());
                    System.out.println("\n" + message);
                    System.out.print(username + ": ");
                    
                } catch (IOException e) {
                    break;
                }
            }
        });
        receiveThread.start();
        
        // Thread gửi tin nhắn
        Scanner scanner = new Scanner(System.in);
        
        while (true) {
            System.out.print(username + ": ");
            String message = scanner.nextLine();
            
            if ("quit".equalsIgnoreCase(message)) {
                break;
            }
            
            sendMessage(username + ": " + message);
        }
        
        socket.close();
    }
    
    private void sendMessage(String message) {
        try {
            byte[] data = message.getBytes();
            DatagramPacket packet = new DatagramPacket(
                data, 
                data.length, 
                serverAddress, 
                serverPort
            );
            socket.send(packet);
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    public static void main(String[] args) {
        try {
            UDPChatClient client = new UDPChatClient("localhost", 9876, "User1");
            client.startChat();
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
```

### UDP Chat Server (broadcast)

```java
import java.net.*;
import java.io.*;
import java.util.*;
import java.util.concurrent.*;

public class UDPChatServer {
    private static final int PORT = 9876;
    private static Set<ClientInfo> clients = ConcurrentHashMap.newKeySet();
    
    static class ClientInfo {
        InetAddress address;
        int port;
        
        ClientInfo(InetAddress address, int port) {
            this.address = address;
            this.port = port;
        }
        
        @Override
        public boolean equals(Object o) {
            if (this == o) return true;
            if (o == null || getClass() != o.getClass()) return false;
            ClientInfo that = (ClientInfo) o;
            return port == that.port && address.equals(that.address);
        }
        
        @Override
        public int hashCode() {
            return Objects.hash(address, port);
        }
    }
    
    public static void main(String[] args) {
        try (DatagramSocket socket = new DatagramSocket(PORT)) {
            System.out.println("UDP Chat Server đang chạy trên port " + PORT);
            
            byte[] buffer = new byte[1024];
            
            while (true) {
                DatagramPacket packet = new DatagramPacket(buffer, buffer.length);
                socket.receive(packet);
                
                ClientInfo client = new ClientInfo(
                    packet.getAddress(),
                    packet.getPort()
                );
                
                // Thêm client mới
                clients.add(client);
                
                String message = new String(packet.getData(), 0, packet.getLength());
                System.out.println("Nhận: " + message);
                
                // Broadcast đến tất cả client
                broadcast(socket, message, client);
            }
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    private static void broadcast(DatagramSocket socket, String message, ClientInfo sender) {
        byte[] data = message.getBytes();
        
        for (ClientInfo client : clients) {
            // Không gửi lại cho người gửi
            if (client.equals(sender)) {
                continue;
            }
            
            try {
                DatagramPacket packet = new DatagramPacket(
                    data,
                    data.length,
                    client.address,
                    client.port
                );
                socket.send(packet);
                
            } catch (IOException e) {
                System.err.println("Không gửi được đến " + client.address);
            }
        }
    }
}
```

## File Transfer qua UDP

### Reliable UDP File Transfer

```java
import java.net.*;
import java.io.*;

public class ReliableUDPFileSender {
    private static final int PACKET_SIZE = 1024;
    private static final int TIMEOUT = 1000; // 1 giây
    private static final int MAX_RETRIES = 3;
    
    public static void sendFile(String filename, String hostname, int port) {
        try {
            DatagramSocket socket = new DatagramSocket();
            socket.setSoTimeout(TIMEOUT);
            
            InetAddress address = InetAddress.getByName(hostname);
            File file = new File(filename);
            FileInputStream fis = new FileInputStream(file);
            
            System.out.println("Đang gửi file: " + filename);
            System.out.println("Kích thước: " + file.length() + " bytes");
            
            byte[] buffer = new byte[PACKET_SIZE];
            int sequenceNumber = 0;
            int bytesRead;
            
            while ((bytesRead = fis.read(buffer)) != -1) {
                boolean acked = false;
                int retries = 0;
                
                while (!acked && retries < MAX_RETRIES) {
                    // Tạo packet với sequence number
                    ByteArrayOutputStream baos = new ByteArrayOutputStream();
                    DataOutputStream dos = new DataOutputStream(baos);
                    
                    dos.writeInt(sequenceNumber);
                    dos.write(buffer, 0, bytesRead);
                    
                    byte[] data = baos.toByteArray();
                    DatagramPacket sendPacket = new DatagramPacket(
                        data, 
                        data.length, 
                        address, 
                        port
                    );
                    
                    socket.send(sendPacket);
                    System.out.println("Gửi packet #" + sequenceNumber);
                    
                    // Chờ ACK
                    try {
                        byte[] ackBuffer = new byte[4];
                        DatagramPacket ackPacket = new DatagramPacket(
                            ackBuffer, 
                            ackBuffer.length
                        );
                        
                        socket.receive(ackPacket);
                        
                        ByteArrayInputStream bais = new ByteArrayInputStream(ackBuffer);
                        DataInputStream dis = new DataInputStream(bais);
                        int ackNumber = dis.readInt();
                        
                        if (ackNumber == sequenceNumber) {
                            System.out.println("Nhận ACK #" + ackNumber);
                            acked = true;
                        }
                        
                    } catch (SocketTimeoutException e) {
                        retries++;
                        System.out.println("Timeout, gửi lại lần " + retries);
                    }
                }
                
                if (!acked) {
                    System.err.println("Gửi packet #" + sequenceNumber + " thất bại");
                    break;
                }
                
                sequenceNumber++;
            }
            
            // Gửi packet kết thúc
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            DataOutputStream dos = new DataOutputStream(baos);
            dos.writeInt(-1); // Sequence number -1 = end
            
            byte[] endData = baos.toByteArray();
            DatagramPacket endPacket = new DatagramPacket(
                endData, 
                endData.length, 
                address, 
                port
            );
            socket.send(endPacket);
            
            fis.close();
            socket.close();
            
            System.out.println("Gửi file hoàn tất!");
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    public static void main(String[] args) {
        sendFile("test.txt", "localhost", 9876);
    }
}
```

## Broadcast và Multicast

### Broadcast message

```java
import java.net.*;
import java.io.*;

public class UDPBroadcaster {
    public static void main(String[] args) {
        int port = 9876;
        
        try (DatagramSocket socket = new DatagramSocket()) {
            socket.setBroadcast(true);
            
            String message = "Broadcast message!";
            byte[] data = message.getBytes();
            
            // Broadcast address
            InetAddress broadcastAddress = InetAddress.getByName("255.255.255.255");
            
            DatagramPacket packet = new DatagramPacket(
                data,
                data.length,
                broadcastAddress,
                port
            );
            
            socket.send(packet);
            System.out.println("Đã broadcast: " + message);
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
```

### Multicast group

```java
import java.net.*;
import java.io.*;

public class MulticastReceiver {
    public static void main(String[] args) {
        String multicastAddress = "230.0.0.1";
        int port = 9876;
        
        try {
            InetAddress group = InetAddress.getByName(multicastAddress);
            MulticastSocket socket = new MulticastSocket(port);
            
            // Join multicast group
            socket.joinGroup(group);
            System.out.println("Đã join group: " + multicastAddress);
            
            byte[] buffer = new byte[1024];
            
            while (true) {
                DatagramPacket packet = new DatagramPacket(buffer, buffer.length);
                socket.receive(packet);
                
                String message = new String(packet.getData(), 0, packet.getLength());
                System.out.println("Nhận multicast: " + message);
            }
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
```

## Best Practices

### 1. Xử lý packet loss
```java
// Implement ACK/NACK mechanism
// Sequence numbers
// Timeout and retransmission
```

### 2. Kiểm tra kích thước packet
```java
// MTU thường là 1500 bytes
// UDP header: 8 bytes
// IP header: 20 bytes
// Safe size: 1472 bytes
private static final int SAFE_PACKET_SIZE = 1472;
```

### 3. Timeout hợp lý
```java
socket.setSoTimeout(5000); // 5 giây
```

### 4. Buffer size
```java
socket.setReceiveBufferSize(65536); // 64KB
socket.setSendBufferSize(65536);
```

### 5. Close socket
```java
try (DatagramSocket socket = new DatagramSocket()) {
    // Code
}
```

## Kết luận

UDP Socket Programming phù hợp cho các ứng dụng cần tốc độ cao và có thể chấp nhận mất gói tin như streaming, gaming, VoIP. Hiểu rõ sự khác biệt giữa TCP và UDP giúp bạn chọn giao thức phù hợp cho từng tình huống.

## Tài liệu tham khảo

- [Java DatagramSocket Documentation](https://docs.oracle.com/javase/8/docs/api/java/net/DatagramSocket.html)
- [UDP Protocol RFC 768](https://tools.ietf.org/html/rfc768)
- [Multicast RFC 1112](https://tools.ietf.org/html/rfc1112)
