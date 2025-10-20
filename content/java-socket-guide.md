---
title: "Lập trình mạng Java & JavaScript"
date: 2025-10-18T08:00:00+07:00
type: "page"
layout: "single"
---

<style>
.course-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    margin: 2rem 0;
}

.course-card {
    background: #f8f9fa;
    border-radius: 8px;
    padding: 1.5rem;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    border-left: 4px solid #007bff;
}

.course-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 16px rgba(0,0,0,0.15);
}

.course-number {
    display: inline-block;
    background: #007bff;
    color: white;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    text-align: center;
    line-height: 40px;
    font-weight: bold;
    margin-bottom: 1rem;
}

.course-title {
    font-size: 1.3rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #2c3e50;
}

.course-desc {
    color: #6c757d;
    margin-bottom: 1rem;
    line-height: 1.6;
}

.course-topics {
    list-style: none;
    padding: 0;
    margin-bottom: 1rem;
}

.course-topics li {
    padding: 0.3rem 0;
    color: #495057;
    font-size: 0.9rem;
}

.course-topics li:before {
    content: "✓ ";
    color: #28a745;
    font-weight: bold;
    margin-right: 0.5rem;
}

.btn-read {
    display: inline-block;
    background: #007bff;
    color: white;
    padding: 0.6rem 1.5rem;
    text-decoration: none;
    border-radius: 4px;
    font-weight: 500;
    transition: background 0.3s ease;
}

.btn-read:hover {
    background: #0056b3;
    color: white;
}

.intro-section {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 3rem 2rem;
    border-radius: 12px;
    margin-bottom: 3rem;
    text-align: center;
}

.intro-section h1 {
    margin-bottom: 1rem;
    font-size: 2.5rem;
}

.intro-section p {
    font-size: 1.2rem;
    opacity: 0.95;
}

.learning-outcomes {
    background: #e8f5e9;
    padding: 2rem;
    border-radius: 8px;
    margin: 2rem 0;
}

.learning-outcomes h2 {
    color: #2e7d32;
    margin-bottom: 1rem;
}

.outcomes-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
}

.outcome-item {
    padding: 1rem;
    background: white;
    border-radius: 4px;
    border-left: 3px solid #4caf50;
}
</style>

<div class="intro-section">
    <h1>🚀 Lập trình mạng Java & JavaScript</h1>
    <p>Series học tập toàn diện về Network Programming - Từ cơ bản đến thực chiến</p>
</div>

## 📖 Về series này

Chào mừng bạn đến với **Java Socket cơ bản**! Đây là chuỗi 7 bài viết hướng dẫn chi tiết về lập trình mạng, kết hợp giữa Java (backend) và JavaScript (frontend), với hàng trăm ví dụ code thực tế có thể chạy ngay.

<div class="course-grid">

<div class="course-card">
    <div class="course-number">1</div>
    <h3 class="course-title">HTTP Request trong Java</h3>
    <p class="course-desc">Làm chủ HTTP requests trong Java với các API cổ điển và hiện đại</p>
    <ul class="course-topics">
        <li>HttpURLConnection (GET, POST)</li>
        <li>HttpClient API (Java 11+)</li>
        <li>Response & Headers handling</li>
        <li>Timeout và Error handling</li>
    </ul>
    <a href="/posts/http-request-java/" class="btn-read">Đọc bài viết →</a>
</div>

<div class="course-card">
    <div class="course-number">2</div>
    <h3 class="course-title">REST API với Spring Boot</h3>
    <p class="course-desc">Xây dựng REST API production-ready với Spring Boot framework</p>
    <ul class="course-topics">
        <li>Setup Spring Boot project</li>
        <li>CRUD operations đầy đủ</li>
        <li>MVC pattern & JPA</li>
        <li>Exception handling & Validation</li>
    </ul>
    <a href="/posts/rest-api-spring-boot/" class="btn-read">Đọc bài viết →</a>
</div>

<div class="course-card">
    <div class="course-number">3</div>
    <h3 class="course-title">Fetch API trong JavaScript</h3>
    <p class="course-desc">Modern JavaScript API để tương tác với REST services</p>
    <ul class="course-topics">
        <li>GET, POST, PUT, DELETE</li>
        <li>Async/Await pattern</li>
        <li>AbortController & Timeout</li>
        <li>CRUD application example</li>
    </ul>
    <a href="/posts/fetch-api-javascript/" class="btn-read">Đọc bài viết →</a>
</div>

<div class="course-card">
    <div class="course-number">4</div>
    <h3 class="course-title">WebSocket trong JavaScript</h3>
    <p class="course-desc">Real-time bidirectional communication với WebSocket</p>
    <ul class="course-topics">
        <li>WebSocket lifecycle</li>
        <li>Chat application hoàn chỉnh</li>
        <li>Reconnection logic</li>
        <li>Heartbeat mechanism</li>
    </ul>
    <a href="/posts/websocket-javascript/" class="btn-read">Đọc bài viết →</a>
</div>

<div class="course-card">
    <div class="course-number">5</div>
    <h3 class="course-title">So sánh Java và JavaScript</h3>
    <p class="course-desc">Phân tích chi tiết sự khác biệt giữa hai ngôn ngữ phổ biến</p>
    <ul class="course-topics">
        <li>Syntax & Type systems</li>
        <li>OOP: Class vs Prototype</li>
        <li>Arrays & Collections</li>
        <li>Async programming patterns</li>
    </ul>
    <a href="/posts/java-vs-javascript/" class="btn-read">Đọc bài viết →</a>
</div>

<div class="course-card">
    <div class="course-number">6</div>
    <h3 class="course-title">JSON trong lập trình mạng</h3>
    <p class="course-desc">Định dạng dữ liệu phổ biến nhất cho web APIs</p>
    <ul class="course-topics">
        <li>JSON syntax & data types</li>
        <li>Parse & Stringify (JavaScript)</li>
        <li>Jackson & Gson (Java)</li>
        <li>Validation & Error handling</li>
    </ul>
    <a href="/posts/json-programming/" class="btn-read">Đọc bài viết →</a>
</div>

<div class="course-card">
    <div class="course-number">7</div>
    <h3 class="course-title">MQTT trong IoT</h3>
    <p class="course-desc">Giao thức messaging nhẹ cho Internet of Things</p>
    <ul class="course-topics">
        <li>MQTT & Pub/Sub pattern</li>
        <li>QoS levels (0, 1, 2)</li>
        <li>MQTT.js & Eclipse Paho</li>
        <li>IoT monitoring example</li>
    </ul>
    <a href="/posts/mqtt-iot/" class="btn-read">Đọc bài viết →</a>
</div>

</div>

<div class="learning-outcomes">
    <h2>🎯 Sau khi hoàn thành series, bạn sẽ có thể:</h2>
    <div class="outcomes-grid">
        <div class="outcome-item">
            <strong>Backend Development</strong><br>
            Xây dựng REST APIs với Java và Spring Boot
        </div>
        <div class="outcome-item">
            <strong>Frontend Integration</strong><br>
            Tích hợp APIs bằng Fetch và WebSocket
        </div>
        <div class="outcome-item">
            <strong>Real-time Apps</strong><br>
            Tạo ứng dụng chat và notification system
        </div>
        <div class="outcome-item">
            <strong>IoT Projects</strong><br>
            Phát triển IoT solutions với MQTT
        </div>
        <div class="outcome-item">
            <strong>Data Exchange</strong><br>
            Làm việc hiệu quả với JSON
        </div>
        <div class="outcome-item">
            <strong>Best Practices</strong><br>
            Áp dụng error handling và security
        </div>
    </div>
</div>

## 📋 Yêu cầu trước khi học

- **Java**: JDK 11+ đã cài đặt
- **JavaScript**: Node.js & npm
- **IDE**: IntelliJ IDEA, VS Code, hoặc Eclipse
- **Kiến thức nền**: Hiểu cơ bản về Java/JavaScript và HTTP

## 🎓 Cách học hiệu quả

1. **Học tuần tự** từ bài 1 đến bài 7 để hiểu logic progression
2. **Thực hành code** - Mỗi bài có code mẫu để chạy ngay
3. **Làm exercises** - Thử modify code để hiểu sâu hơn
4. **Build projects** - Kết hợp kiến thức để xây dựng app hoàn chỉnh

## 🔗 Tài nguyên bổ sung

- [Java Documentation](https://docs.oracle.com/en/java/)
- [MDN Web Docs - JavaScript](https://developer.mozilla.org/)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Node.js Documentation](https://nodejs.org/)

---

<div style="text-align: center; margin: 3rem 0; padding: 2rem; background: #fff3cd; border-radius: 8px;">
    <h3 style="color: #856404; margin-bottom: 1rem;">🚀 Bắt đầu ngay!</h3>
    <p style="color: #856404; margin-bottom: 1.5rem;">Hãy bắt đầu hành trình học tập của bạn</p>
    <a href="/posts/http-request-java/" class="btn-read" style="background: #856404;">Bài 1: HTTP Request trong Java →</a>
</div>

**Happy Coding! 💻✨**
