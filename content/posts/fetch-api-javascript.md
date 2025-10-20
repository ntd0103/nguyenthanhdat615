+++
title = "Fetch API trong JavaScript"
date = "2025-10-18T11:00:00+07:00"
draft = false
categories = ["JavaScript"]
tags = ["javascript", "fetch", "api", "async", "promise"]
+++

## Giới thiệu về Fetch API

Fetch API là một interface hiện đại trong JavaScript để thực hiện HTTP requests. Nó thay thế cho XMLHttpRequest cũ và sử dụng Promises, giúp code dễ đọc và dễ bảo trì hơn.

## Cú pháp cơ bản

```javascript
fetch(url, options)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

## GET Request

### Ví dụ cơ bản

```javascript
// GET request đơn giản
fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(data => {
    console.log('Data:', data);
  })
  .catch(error => {
    console.error('Error:', error);
  });
```

### Với Async/Await

```javascript
async function getPost() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Post:', data);
    return data;
  } catch (error) {
    console.error('Error fetching post:', error);
  }
}

// Gọi hàm
getPost();
```

### Lấy nhiều posts

```javascript
async function getAllPosts() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await response.json();
    
    // Hiển thị 5 posts đầu tiên
    posts.slice(0, 5).forEach(post => {
      console.log(`${post.id}: ${post.title}`);
    });
    
    return posts;
  } catch (error) {
    console.error('Error:', error);
  }
}

getAllPosts();
```

## POST Request

### Tạo dữ liệu mới

```javascript
async function createPost() {
  const newPost = {
    title: 'My New Post',
    body: 'This is the content of my post',
    userId: 1
  };
  
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newPost)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Created post:', data);
    return data;
  } catch (error) {
    console.error('Error creating post:', error);
  }
}

createPost();
```

### Gửi form data

```javascript
async function submitForm(formData) {
  try {
    const response = await fetch('https://example.com/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        age: formData.age
      })
    });
    
    const result = await response.json();
    console.log('Success:', result);
    return result;
  } catch (error) {
    console.error('Error:', error);
  }
}

// Sử dụng
submitForm({
  name: 'John Doe',
  email: 'john@example.com',
  age: 25
});
```

## PUT Request (Cập nhật)

```javascript
async function updatePost(id, updatedData) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedData)
    });
    
    const data = await response.json();
    console.log('Updated post:', data);
    return data;
  } catch (error) {
    console.error('Error updating post:', error);
  }
}

// Sử dụng
updatePost(1, {
  title: 'Updated Title',
  body: 'Updated content',
  userId: 1
});
```

## PATCH Request (Cập nhật một phần)

```javascript
async function patchPost(id, partialData) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(partialData)
    });
    
    const data = await response.json();
    console.log('Patched post:', data);
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
}

// Chỉ cập nhật title
patchPost(1, { title: 'New Title Only' });
```

## DELETE Request

```javascript
async function deletePost(id) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: 'DELETE'
    });
    
    if (response.ok) {
      console.log(`Post ${id} deleted successfully`);
      return true;
    }
  } catch (error) {
    console.error('Error deleting post:', error);
    return false;
  }
}

deletePost(1);
```

## Xử lý Headers

### Đọc Response Headers

```javascript
async function getHeaders() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
  
  // Lấy một header cụ thể
  const contentType = response.headers.get('Content-Type');
  console.log('Content-Type:', contentType);
  
  // Duyệt qua tất cả headers
  for (let [key, value] of response.headers) {
    console.log(`${key}: ${value}`);
  }
}
```

### Gửi Custom Headers

```javascript
async function fetchWithAuth() {
  const response = await fetch('https://api.example.com/data', {
    headers: {
      'Authorization': 'Bearer YOUR_TOKEN_HERE',
      'Content-Type': 'application/json',
      'X-Custom-Header': 'Custom Value'
    }
  });
  
  const data = await response.json();
  return data;
}
```

## Xử lý các loại Response khác nhau

### JSON Response

```javascript
const data = await response.json();
```

### Text Response

```javascript
const text = await response.text();
```

### Blob (file, hình ảnh)

```javascript
async function fetchImage() {
  const response = await fetch('https://example.com/image.jpg');
  const blob = await response.blob();
  const imageUrl = URL.createObjectURL(blob);
  
  // Hiển thị hình ảnh
  const img = document.createElement('img');
  img.src = imageUrl;
  document.body.appendChild(img);
}
```

### Form Data

```javascript
const formData = await response.formData();
```

## Xử lý lỗi chi tiết

```javascript
async function fetchWithErrorHandling(url) {
  try {
    const response = await fetch(url);
    
    // Kiểm tra status code
    if (!response.ok) {
      switch (response.status) {
        case 404:
          throw new Error('Resource not found');
        case 401:
          throw new Error('Unauthorized');
        case 500:
          throw new Error('Server error');
        default:
          throw new Error(`HTTP error! status: ${response.status}`);
      }
    }
    
    const data = await response.json();
    return data;
    
  } catch (error) {
    if (error.name === 'TypeError') {
      console.error('Network error:', error);
    } else {
      console.error('Error:', error.message);
    }
    throw error;
  }
}
```

## Timeout và Abort

### Với AbortController

```javascript
async function fetchWithTimeout(url, timeout = 5000) {
  const controller = new AbortController();
  const signal = controller.signal;
  
  // Timeout
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, { signal });
    clearTimeout(timeoutId);
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      console.error('Request timeout');
    } else {
      console.error('Error:', error);
    }
    throw error;
  }
}

// Sử dụng
fetchWithTimeout('https://jsonplaceholder.typicode.com/posts/1', 3000);
```

### Hủy request thủ công

```javascript
const controller = new AbortController();
const signal = controller.signal;

// Bắt đầu fetch
fetch('https://example.com/api', { signal })
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => {
    if (error.name === 'AbortError') {
      console.log('Fetch aborted');
    }
  });

// Hủy request sau 2 giây
setTimeout(() => controller.abort(), 2000);
```

## Ví dụ thực tế: CRUD Application

```javascript
class UserAPI {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }
  
  // GET all users
  async getUsers() {
    try {
      const response = await fetch(`${this.baseURL}/users`);
      return await response.json();
    } catch (error) {
      console.error('Error getting users:', error);
      throw error;
    }
  }
  
  // GET user by ID
  async getUser(id) {
    try {
      const response = await fetch(`${this.baseURL}/users/${id}`);
      if (!response.ok) throw new Error('User not found');
      return await response.json();
    } catch (error) {
      console.error('Error getting user:', error);
      throw error;
    }
  }
  
  // CREATE user
  async createUser(userData) {
    try {
      const response = await fetch(`${this.baseURL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      return await response.json();
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }
  
  // UPDATE user
  async updateUser(id, userData) {
    try {
      const response = await fetch(`${this.baseURL}/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      return await response.json();
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  }
  
  // DELETE user
  async deleteUser(id) {
    try {
      const response = await fetch(`${this.baseURL}/users/${id}`, {
        method: 'DELETE'
      });
      return response.ok;
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  }
}

// Sử dụng
const api = new UserAPI('https://jsonplaceholder.typicode.com');

// Lấy tất cả users
api.getUsers().then(users => console.log('Users:', users));

// Tạo user mới
api.createUser({
  name: 'John Doe',
  email: 'john@example.com'
}).then(user => console.log('Created:', user));
```

## Kết luận

Fetch API cung cấp:
- **Promise-based**: Dễ sử dụng với async/await
- **Modern**: Thay thế XMLHttpRequest
- **Flexible**: Hỗ trợ nhiều loại request và response
- **Powerful**: Có thể xử lý timeout, abort, custom headers

**Lưu ý**:
- Fetch không reject khi HTTP status là 404 hoặc 500, cần kiểm tra `response.ok`
- Cần polyfill cho trình duyệt cũ
- Luôn xử lý errors với try/catch

Trong bài tiếp theo, chúng ta sẽ tìm hiểu về WebSocket trong JavaScript!
