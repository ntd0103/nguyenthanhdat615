+++
title = "WebSocket trong JavaScript"
date = "2025-10-18T12:00:00+07:00"
draft = false
categories = ["JavaScript"]
tags = ["javascript", "websocket", "real-time", "communication"]
+++

## Giới thiệu về WebSocket

WebSocket là một giao thức truyền thông hai chiều (full-duplex) giữa client và server qua một kết nối TCP duy nhất. Khác với HTTP request-response, WebSocket cho phép server chủ động gửi dữ liệu đến client mà không cần client yêu cầu.

## Khi nào sử dụng WebSocket?

- **Chat applications**: Tin nhắn thời gian thực
- **Live notifications**: Thông báo tức thì
- **Gaming**: Multiplayer games
- **Stock trading**: Cập nhật giá realtime
- **Collaborative editing**: Google Docs style
- **Live sports scores**: Cập nhật tỷ số trực tiếp

## WebSocket vs HTTP

| Feature | HTTP | WebSocket |
|---------|------|-----------|
| Kết nối | Request/Response | Persistent connection |
| Chiều giao tiếp | Một chiều | Hai chiều |
| Overhead | Cao (headers mỗi request) | Thấp (sau khi kết nối) |
| Real-time | Polling/Long polling | Native support |

## Cú pháp cơ bản

```javascript
// Tạo WebSocket connection
const socket = new WebSocket('ws://localhost:8080');

// Lắng nghe events
socket.onopen = function(event) {
  console.log('Connection opened');
};

socket.onmessage = function(event) {
  console.log('Message received:', event.data);
};

socket.onerror = function(error) {
  console.error('WebSocket error:', error);
};

socket.onclose = function(event) {
  console.log('Connection closed');
};
```

## Kết nối WebSocket

### Ví dụ cơ bản

```javascript
// Kết nối đến WebSocket server
const socket = new WebSocket('ws://localhost:8080/chat');

socket.addEventListener('open', (event) => {
  console.log('Connected to WebSocket server');
  
  // Gửi message khi kết nối thành công
  socket.send('Hello Server!');
});

socket.addEventListener('message', (event) => {
  console.log('Message from server:', event.data);
});

socket.addEventListener('error', (error) => {
  console.error('WebSocket Error:', error);
});

socket.addEventListener('close', (event) => {
  console.log('Disconnected from server');
  console.log('Code:', event.code);
  console.log('Reason:', event.reason);
});
```

### Kết nối với WSS (Secure WebSocket)

```javascript
// Sử dụng wss:// cho kết nối an toàn
const secureSocket = new WebSocket('wss://example.com/socket');
```

## Gửi dữ liệu

### Gửi text

```javascript
const socket = new WebSocket('ws://localhost:8080');

socket.onopen = () => {
  // Gửi string
  socket.send('Hello World');
  
  // Gửi JSON
  const data = {
    type: 'message',
    content: 'Hello from client',
    timestamp: Date.now()
  };
  socket.send(JSON.stringify(data));
};
```

### Gửi binary data

```javascript
socket.onopen = () => {
  // Gửi ArrayBuffer
  const buffer = new ArrayBuffer(8);
  socket.send(buffer);
  
  // Gửi Blob
  const blob = new Blob(['Hello'], { type: 'text/plain' });
  socket.send(blob);
};
```

## Nhận dữ liệu

### Nhận text/JSON

```javascript
socket.onmessage = (event) => {
  try {
    // Parse JSON nếu có thể
    const data = JSON.parse(event.data);
    console.log('Received object:', data);
    
    // Xử lý theo type
    switch(data.type) {
      case 'message':
        displayMessage(data.content);
        break;
      case 'notification':
        showNotification(data.content);
        break;
      default:
        console.log('Unknown message type');
    }
  } catch (e) {
    // Không phải JSON, xử lý như text
    console.log('Received text:', event.data);
  }
};
```

### Nhận binary data

```javascript
// Thiết lập binary type
socket.binaryType = 'arraybuffer'; // hoặc 'blob'

socket.onmessage = (event) => {
  if (event.data instanceof ArrayBuffer) {
    console.log('Received ArrayBuffer:', event.data);
  } else if (event.data instanceof Blob) {
    console.log('Received Blob:', event.data);
  } else {
    console.log('Received text:', event.data);
  }
};
```

## Kiểm tra trạng thái kết nối

```javascript
function checkConnectionState(socket) {
  switch (socket.readyState) {
    case WebSocket.CONNECTING:
      console.log('Connecting...');
      break;
    case WebSocket.OPEN:
      console.log('Connected');
      break;
    case WebSocket.CLOSING:
      console.log('Closing...');
      break;
    case WebSocket.CLOSED:
      console.log('Closed');
      break;
  }
}

// Sử dụng
checkConnectionState(socket);
```

## Đóng kết nối

```javascript
// Đóng kết nối thông thường
socket.close();

// Đóng với code và reason
socket.close(1000, 'Work complete');

// Close codes phổ biến:
// 1000 - Normal closure
// 1001 - Going away
// 1002 - Protocol error
// 1003 - Unsupported data
```

## Ví dụ: Chat Application

### Client-side

```javascript
class ChatClient {
  constructor(url) {
    this.url = url;
    this.socket = null;
    this.messageHandlers = [];
  }
  
  connect() {
    this.socket = new WebSocket(this.url);
    
    this.socket.onopen = () => {
      console.log('Connected to chat server');
      this.onConnect();
    };
    
    this.socket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      this.handleMessage(message);
    };
    
    this.socket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
    
    this.socket.onclose = (event) => {
      console.log('Disconnected from chat server');
      this.onDisconnect();
      
      // Tự động reconnect sau 3 giây
      setTimeout(() => this.connect(), 3000);
    };
  }
  
  sendMessage(text) {
    if (this.socket.readyState === WebSocket.OPEN) {
      const message = {
        type: 'message',
        text: text,
        timestamp: Date.now()
      };
      this.socket.send(JSON.stringify(message));
    } else {
      console.error('WebSocket is not connected');
    }
  }
  
  handleMessage(message) {
    this.messageHandlers.forEach(handler => handler(message));
  }
  
  onMessage(handler) {
    this.messageHandlers.push(handler);
  }
  
  onConnect() {
    // Override this method
  }
  
  onDisconnect() {
    // Override this method
  }
  
  disconnect() {
    if (this.socket) {
      this.socket.close();
    }
  }
}

// Sử dụng
const chat = new ChatClient('ws://localhost:8080/chat');

chat.onConnect = () => {
  console.log('Chat is ready!');
  // Gửi message khi join
  chat.sendMessage('User joined the chat');
};

chat.onMessage((message) => {
  console.log(`[${new Date(message.timestamp).toLocaleTimeString()}] ${message.text}`);
  // Hiển thị message trong UI
  displayChatMessage(message);
});

chat.connect();

// Gửi message khi user type
document.getElementById('sendBtn').addEventListener('click', () => {
  const input = document.getElementById('messageInput');
  chat.sendMessage(input.value);
  input.value = '';
});
```

### HTML cho Chat

```html
<!DOCTYPE html>
<html>
<head>
  <title>WebSocket Chat</title>
  <style>
    #chatBox {
      width: 400px;
      height: 300px;
      border: 1px solid #ccc;
      overflow-y: scroll;
      padding: 10px;
      margin-bottom: 10px;
    }
    .message {
      margin: 5px 0;
      padding: 5px;
      background: #f0f0f0;
      border-radius: 5px;
    }
    .timestamp {
      font-size: 0.8em;
      color: #666;
    }
  </style>
</head>
<body>
  <h1>WebSocket Chat</h1>
  
  <div id="chatBox"></div>
  
  <input type="text" id="messageInput" placeholder="Type a message..." 
         style="width: 300px;">
  <button id="sendBtn">Send</button>
  
  <script src="chat-client.js"></script>
</body>
</html>
```

## Reconnection Logic

```javascript
class ReconnectingWebSocket {
  constructor(url, options = {}) {
    this.url = url;
    this.reconnectDelay = options.reconnectDelay || 3000;
    this.maxReconnectAttempts = options.maxReconnectAttempts || 5;
    this.reconnectAttempts = 0;
    this.socket = null;
    this.shouldReconnect = true;
  }
  
  connect() {
    this.socket = new WebSocket(this.url);
    
    this.socket.onopen = (event) => {
      console.log('Connected');
      this.reconnectAttempts = 0;
      this.onopen(event);
    };
    
    this.socket.onmessage = (event) => {
      this.onmessage(event);
    };
    
    this.socket.onerror = (error) => {
      console.error('WebSocket error:', error);
      this.onerror(error);
    };
    
    this.socket.onclose = (event) => {
      console.log('Connection closed');
      this.onclose(event);
      
      if (this.shouldReconnect && 
          this.reconnectAttempts < this.maxReconnectAttempts) {
        this.reconnectAttempts++;
        console.log(`Reconnecting... (Attempt ${this.reconnectAttempts})`);
        setTimeout(() => this.connect(), this.reconnectDelay);
      }
    };
  }
  
  send(data) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(data);
    } else {
      console.error('Cannot send - WebSocket is not connected');
    }
  }
  
  close() {
    this.shouldReconnect = false;
    if (this.socket) {
      this.socket.close();
    }
  }
  
  // Event handlers (override these)
  onopen(event) {}
  onmessage(event) {}
  onerror(error) {}
  onclose(event) {}
}

// Sử dụng
const ws = new ReconnectingWebSocket('ws://localhost:8080', {
  reconnectDelay: 3000,
  maxReconnectAttempts: 10
});

ws.onopen = () => console.log('Connected!');
ws.onmessage = (event) => console.log('Message:', event.data);
ws.connect();
```

## Heartbeat/Ping-Pong

```javascript
class WebSocketWithHeartbeat {
  constructor(url) {
    this.url = url;
    this.socket = null;
    this.pingInterval = null;
    this.pingTimeout = 30000; // 30 seconds
  }
  
  connect() {
    this.socket = new WebSocket(this.url);
    
    this.socket.onopen = () => {
      console.log('Connected');
      this.startHeartbeat();
    };
    
    this.socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      if (data.type === 'pong') {
        console.log('Received pong from server');
      } else {
        this.handleMessage(data);
      }
    };
    
    this.socket.onclose = () => {
      console.log('Disconnected');
      this.stopHeartbeat();
    };
  }
  
  startHeartbeat() {
    this.pingInterval = setInterval(() => {
      if (this.socket.readyState === WebSocket.OPEN) {
        this.socket.send(JSON.stringify({ type: 'ping' }));
      }
    }, this.pingTimeout);
  }
  
  stopHeartbeat() {
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
    }
  }
  
  handleMessage(data) {
    console.log('Message:', data);
  }
}
```

## Kết luận

WebSocket cung cấp:
- **Real-time communication**: Giao tiếp thời gian thực
- **Bi-directional**: Server có thể push dữ liệu đến client
- **Low latency**: Độ trễ thấp
- **Efficient**: Tiết kiệm bandwidth sau khi kết nối

**Best Practices**:
- Implement reconnection logic
- Use heartbeat/ping-pong để detect connection issues
- Validate và sanitize data
- Handle errors gracefully
- Close connections khi không cần thiết

Trong bài tiếp theo, chúng ta sẽ so sánh Java và JavaScript!
