+++
title = "Axios - HTTP Client cho JavaScript"
date = "2025-10-20T11:00:00+07:00"
draft = false
 categories = ["JavaScript", "Blog"]
tags = ["javascript", "axios", "http", "api", "promise"]
+++

## Giới thiệu về Axios

Axios là một HTTP client dựa trên Promise cho JavaScript, hoạt động trên cả browser và Node.js. Axios cung cấp API đơn giản, mạnh mẽ hơn Fetch API với nhiều tính năng built-in như interceptors, automatic JSON transformation, timeout, cancel requests.

## Tại sao chọn Axios?

### So sánh với Fetch API

| Tính năng | Axios | Fetch |
|-----------|-------|-------|
| **JSON transform** | Tự động | Cần `.json()` |
| **Request/Response interceptors** | ✅ | ❌ |
| **Cancel requests** | ✅ | Phức tạp |
| **Timeout** | Built-in | Cần AbortController |
| **Progress tracking** | ✅ | ❌ |
| **HTTP error handling** | Tự động reject | Cần check `response.ok` |
| **Browser support** | IE11+ | Modern browsers |

## Cài đặt Axios

### Browser (CDN)

```html
<script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
```

### Node.js / npm

```bash
npm install axios
```

### Import trong code

```javascript
// CommonJS
const axios = require('axios');

// ES6 Module
import axios from 'axios';
```

## GET Request

### GET cơ bản

```javascript
// GET request đơn giản
axios.get('https://jsonplaceholder.typicode.com/users')
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    console.error('Error:', error);
  });

// Với async/await
async function getUsers() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users');
    console.log(response.data);
  } catch (error) {
    console.error('Error:', error);
  }
}
```

### GET với query parameters

```javascript
// Cách 1: URL string
axios.get('https://api.example.com/users?page=2&limit=10');

// Cách 2: params object (recommended)
axios.get('https://api.example.com/users', {
  params: {
    page: 2,
    limit: 10,
    sort: 'name'
  }
})
.then(response => {
  console.log(response.data);
});

// Với async/await
async function searchUsers(keyword) {
  const response = await axios.get('https://api.example.com/search', {
    params: {
      q: keyword,
      type: 'user',
      limit: 20
    }
  });
  
  return response.data;
}
```

## POST Request

### POST với JSON data

```javascript
// POST request cơ bản
axios.post('https://jsonplaceholder.typicode.com/posts', {
  title: 'My Post',
  body: 'This is the content',
  userId: 1
})
.then(response => {
  console.log('Created:', response.data);
})
.catch(error => {
  console.error('Error:', error);
});

// Với async/await
async function createPost(postData) {
  try {
    const response = await axios.post('https://api.example.com/posts', {
      title: postData.title,
      content: postData.content,
      author: postData.author
    });
    
    console.log('Post ID:', response.data.id);
    return response.data;
    
  } catch (error) {
    console.error('Failed to create post:', error);
    throw error;
  }
}
```

### POST với Form Data

```javascript
// FormData
const formData = new FormData();
formData.append('username', 'john_doe');
formData.append('email', 'john@example.com');
formData.append('avatar', fileInput.files[0]);

axios.post('https://api.example.com/upload', formData, {
  headers: {
    'Content-Type': 'multipart/form-data'
  }
})
.then(response => {
  console.log('Uploaded:', response.data);
});
```

### POST với URL-encoded

```javascript
const params = new URLSearchParams();
params.append('username', 'john_doe');
params.append('password', 'secret123');

axios.post('https://api.example.com/login', params, {
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded'
  }
})
.then(response => {
  console.log('Token:', response.data.token);
});
```

## PUT và PATCH Request

### PUT - Cập nhật toàn bộ

```javascript
async function updateUser(userId, userData) {
  try {
    const response = await axios.put(`https://api.example.com/users/${userId}`, {
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      address: userData.address
    });
    
    console.log('Updated user:', response.data);
    return response.data;
    
  } catch (error) {
    console.error('Update failed:', error);
  }
}
```

### PATCH - Cập nhật một phần

```javascript
async function updateEmail(userId, newEmail) {
  try {
    const response = await axios.patch(`https://api.example.com/users/${userId}`, {
      email: newEmail
    });
    
    console.log('Email updated:', response.data);
    return response.data;
    
  } catch (error) {
    console.error('Update failed:', error);
  }
}
```

## DELETE Request

```javascript
// DELETE cơ bản
axios.delete('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => {
    console.log('Deleted successfully');
  })
  .catch(error => {
    console.error('Delete failed:', error);
  });

// Với async/await
async function deletePost(postId) {
  try {
    await axios.delete(`https://api.example.com/posts/${postId}`);
    console.log('Post deleted');
    return true;
    
  } catch (error) {
    console.error('Failed to delete:', error);
    return false;
  }
}

// DELETE với body data (ít dùng)
axios.delete('https://api.example.com/items', {
  data: {
    ids: [1, 2, 3]
  }
});
```

## Headers và Authentication

### Custom headers

```javascript
// Headers trong config
axios.get('https://api.example.com/data', {
  headers: {
    'Authorization': 'Bearer your-token-here',
    'Custom-Header': 'value'
  }
});

// POST với headers
axios.post('https://api.example.com/data', 
  { data: 'value' },
  {
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': 'your-api-key'
    }
  }
);
```

### Bearer Token Authentication

```javascript
const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';

axios.get('https://api.example.com/protected', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
.then(response => {
  console.log('Protected data:', response.data);
});
```

### Basic Authentication

```javascript
axios.get('https://api.example.com/data', {
  auth: {
    username: 'admin',
    password: 'secret123'
  }
})
.then(response => {
  console.log(response.data);
});
```

## Axios Instance

### Tạo instance với config mặc định

```javascript
// Tạo instance
const api = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
    'X-App-Version': '1.0.0'
  }
});

// Sử dụng instance
api.get('/users')
  .then(response => console.log(response.data));

api.post('/posts', { title: 'New Post' });
```

### Multiple instances cho nhiều API

```javascript
// API chính
const mainApi = axios.create({
  baseURL: 'https://api.main.com',
  timeout: 5000
});

// API phân tích
const analyticsApi = axios.create({
  baseURL: 'https://analytics.example.com',
  timeout: 3000,
  headers: {
    'X-Analytics-Key': 'key123'
  }
});

// API thanh toán
const paymentApi = axios.create({
  baseURL: 'https://payment.example.com',
  timeout: 10000
});
```

## Interceptors

### Request Interceptor

```javascript
// Thêm token vào mọi request
axios.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log('Request:', config.method.toUpperCase(), config.url);
    return config;
  },
  error => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);
```

### Response Interceptor

```javascript
// Xử lý response và error tập trung
axios.interceptors.response.use(
  response => {
    console.log('Response:', response.status, response.config.url);
    return response;
  },
  error => {
    if (error.response) {
      // Server trả về error
      switch (error.response.status) {
        case 401:
          console.error('Unauthorized - redirect to login');
          // Redirect to login
          window.location.href = '/login';
          break;
        case 403:
          console.error('Forbidden');
          break;
        case 404:
          console.error('Not found');
          break;
        case 500:
          console.error('Server error');
          break;
        default:
          console.error('Error:', error.response.status);
      }
    } else if (error.request) {
      // Request được gửi nhưng không nhận response
      console.error('No response received');
    } else {
      // Lỗi khác
      console.error('Error:', error.message);
    }
    
    return Promise.reject(error);
  }
);
```

### Interceptor với Instance

```javascript
const api = axios.create({
  baseURL: 'https://api.example.com'
});

// Request interceptor
api.interceptors.request.use(config => {
  config.headers['X-Request-Time'] = Date.now();
  return config;
});

// Response interceptor
api.interceptors.response.use(
  response => {
    const requestTime = response.config.headers['X-Request-Time'];
    const responseTime = Date.now();
    console.log(`Request took ${responseTime - requestTime}ms`);
    return response;
  },
  error => Promise.reject(error)
);
```

## Timeout

```javascript
// Timeout toàn cục
axios.defaults.timeout = 5000; // 5 giây

// Timeout cho một request
axios.get('https://api.example.com/slow-endpoint', {
  timeout: 10000 // 10 giây
})
.then(response => {
  console.log(response.data);
})
.catch(error => {
  if (error.code === 'ECONNABORTED') {
    console.error('Request timeout');
  }
});
```

## Cancel Request

### Sử dụng AbortController

```javascript
const controller = new AbortController();

axios.get('https://api.example.com/data', {
  signal: controller.signal
})
.then(response => {
  console.log(response.data);
})
.catch(error => {
  if (axios.isCancel(error)) {
    console.log('Request canceled:', error.message);
  }
});

// Cancel sau 3 giây
setTimeout(() => {
  controller.abort('Request timeout');
}, 3000);
```

### Sử dụng CancelToken (deprecated nhưng vẫn dùng được)

```javascript
const CancelToken = axios.CancelToken;
const source = CancelToken.source();

axios.get('https://api.example.com/data', {
  cancelToken: source.token
})
.catch(error => {
  if (axios.isCancel(error)) {
    console.log('Request canceled:', error.message);
  }
});

// Cancel request
source.cancel('Operation canceled by user');
```

## Progress Tracking

### Upload progress

```javascript
const formData = new FormData();
formData.append('file', fileInput.files[0]);

axios.post('https://api.example.com/upload', formData, {
  onUploadProgress: progressEvent => {
    const percentCompleted = Math.round(
      (progressEvent.loaded * 100) / progressEvent.total
    );
    console.log(`Upload: ${percentCompleted}%`);
    
    // Update progress bar
    document.getElementById('progress').value = percentCompleted;
  }
})
.then(response => {
  console.log('Upload complete:', response.data);
});
```

### Download progress

```javascript
axios.get('https://api.example.com/download/large-file.zip', {
  responseType: 'blob',
  onDownloadProgress: progressEvent => {
    const percentCompleted = Math.round(
      (progressEvent.loaded * 100) / progressEvent.total
    );
    console.log(`Download: ${percentCompleted}%`);
  }
})
.then(response => {
  // Tạo download link
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'file.zip');
  document.body.appendChild(link);
  link.click();
});
```

## Error Handling

### Chi tiết về error object

```javascript
axios.get('https://api.example.com/data')
  .catch(error => {
    if (error.response) {
      // Server trả về status code ngoài 2xx
      console.log('Data:', error.response.data);
      console.log('Status:', error.response.status);
      console.log('Headers:', error.response.headers);
      
    } else if (error.request) {
      // Request được gửi nhưng không nhận response
      console.log('Request:', error.request);
      
    } else {
      // Lỗi khác trong quá trình setup request
      console.log('Error:', error.message);
    }
    
    console.log('Config:', error.config);
  });
```

### Retry mechanism

```javascript
async function fetchWithRetry(url, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await axios.get(url);
      return response.data;
      
    } catch (error) {
      console.log(`Attempt ${i + 1} failed`);
      
      if (i === maxRetries - 1) {
        throw error;
      }
      
      // Đợi trước khi retry
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
}
```

## Response Schema

```javascript
{
  data: {},           // Response data từ server
  status: 200,        // HTTP status code
  statusText: 'OK',   // HTTP status message
  headers: {},        // Response headers
  config: {},         // Config đã dùng cho request
  request: {}         // XMLHttpRequest instance
}
```

## Concurrent Requests

### Promise.all

```javascript
async function fetchMultipleData() {
  try {
    const [users, posts, comments] = await Promise.all([
      axios.get('https://jsonplaceholder.typicode.com/users'),
      axios.get('https://jsonplaceholder.typicode.com/posts'),
      axios.get('https://jsonplaceholder.typicode.com/comments')
    ]);
    
    console.log('Users:', users.data);
    console.log('Posts:', posts.data);
    console.log('Comments:', comments.data);
    
  } catch (error) {
    console.error('One or more requests failed:', error);
  }
}
```

### axios.all (deprecated, dùng Promise.all)

```javascript
axios.all([
  axios.get('https://api.example.com/users'),
  axios.get('https://api.example.com/posts')
])
.then(axios.spread((usersRes, postsRes) => {
  console.log('Users:', usersRes.data);
  console.log('Posts:', postsRes.data);
}));
```

## Best Practices

### 1. Tạo API service layer

```javascript
// api/userService.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 5000
});

export const userService = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`)
};
```

### 2. Environment-based config

```javascript
const apiUrl = process.env.NODE_ENV === 'production'
  ? 'https://api.production.com'
  : 'http://localhost:3000';

const api = axios.create({
  baseURL: apiUrl
});
```

### 3. Centralized error handling

```javascript
api.interceptors.response.use(
  response => response,
  error => {
    // Log to error tracking service
    if (window.Sentry) {
      window.Sentry.captureException(error);
    }
    
    // Show user-friendly message
    alert('Something went wrong. Please try again.');
    
    return Promise.reject(error);
  }
);
```

## Kết luận

Axios là một HTTP client mạnh mẽ và dễ sử dụng cho JavaScript. Với các tính năng như interceptors, automatic JSON transformation, progress tracking, và cancel requests, Axios giúp việc tương tác với API trở nên đơn giản và hiệu quả hơn.

## Tài liệu tham khảo

- [Axios Official Documentation](https://axios-http.com/)
- [Axios GitHub Repository](https://github.com/axios/axios)
- [MDN Web Docs - HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP)
