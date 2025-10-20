+++
title = "MQTT trong IoT - Giao thức Messaging nhẹ"
date = "2025-10-18T15:00:00+07:00"
draft = false
categories = ["IoT", "Network"]
tags = ["mqtt", "iot", "messaging", "protocol"]
+++

## Giới thiệu về MQTT

MQTT (Message Queuing Telemetry Transport) là một giao thức messaging nhẹ, được thiết kế cho các thiết bị IoT với băng thông thấp, độ trễ cao và kết nối không ổn định.

## Đặc điểm của MQTT

- **Lightweight**: Overhead thấp, phù hợp cho thiết bị nhúng
- **Publish/Subscribe**: Pattern linh hoạt, decoupled
- **QoS Levels**: 3 mức độ đảm bảo giao hàng
- **Persistent Sessions**: Duy trì state khi disconnect
- **Last Will and Testament**: Thông báo khi client disconnect bất thường

## Kiến trúc MQTT

```
┌─────────┐         ┌─────────┐         ┌─────────┐
│Publisher│────────▶│ Broker  │◀────────│Subscriber│
└─────────┘         └─────────┘         └─────────┘
                         │
                    ┌────┴────┐
                    ▼         ▼
              ┌─────────┐ ┌─────────┐
              │Subscriber│ │Subscriber│
              └─────────┘ └─────────┘
```

## QoS (Quality of Service) Levels

### QoS 0 - At most once (Fire and forget)

```
Publisher ────Message────▶ Broker ────Message────▶ Subscriber
          (không đợi ACK)         (không đợi ACK)
```

### QoS 1 - At least once

```
Publisher ────Message────▶ Broker ────Message────▶ Subscriber
          ◀────PUBACK────          ◀────PUBACK────
```

### QoS 2 - Exactly once

```
Publisher ────PUBLISH────▶ Broker ────PUBLISH────▶ Subscriber
          ◀───PUBREC─────          ◀───PUBREC─────
          ────PUBREL────▶          ────PUBREL────▶
          ◀───PUBCOMP────          ◀───PUBCOMP────
```

## Topic Structure

Topics sử dụng hierarchy với `/` làm separator:

```
home/livingroom/temperature
home/livingroom/humidity
home/bedroom/temperature
office/floor1/room101/temperature
```

### Wildcards

- **+**: Single level wildcard
  ```
  home/+/temperature  # Matches:
  # home/livingroom/temperature
  # home/bedroom/temperature
  ```

- **#**: Multi-level wildcard
  ```
  home/#  # Matches:
  # home/livingroom/temperature
  # home/livingroom/humidity
  # home/bedroom/temperature
  ```

## MQTT với JavaScript (Node.js)

### Cài đặt MQTT.js

```bash
npm install mqtt
```

### Publisher Example

```javascript
const mqtt = require('mqtt');

// Kết nối đến MQTT broker
const client = mqtt.connect('mqtt://broker.hivemq.com:1883', {
    clientId: 'publisher_' + Math.random().toString(16).substr(2, 8),
    clean: true,
    connectTimeout: 4000,
    username: '',
    password: '',
    reconnectPeriod: 1000,
});

// Xử lý kết nối thành công
client.on('connect', () => {
    console.log('Connected to MQTT broker');
    
    // Publish message
    const topic = 'home/livingroom/temperature';
    const message = JSON.stringify({
        temperature: 25.5,
        timestamp: Date.now()
    });
    
    client.publish(topic, message, {
        qos: 1,
        retain: false
    }, (error) => {
        if (error) {
            console.error('Publish error:', error);
        } else {
            console.log('Message published successfully');
        }
    });
});

// Xử lý lỗi
client.on('error', (error) => {
    console.error('Connection error:', error);
});

// Xử lý disconnect
client.on('close', () => {
    console.log('Disconnected from broker');
});
```

### Subscriber Example

```javascript
const mqtt = require('mqtt');

const client = mqtt.connect('mqtt://broker.hivemq.com:1883', {
    clientId: 'subscriber_' + Math.random().toString(16).substr(2, 8),
});

client.on('connect', () => {
    console.log('Connected to MQTT broker');
    
    // Subscribe to topic
    client.subscribe('home/livingroom/temperature', {
        qos: 1
    }, (error) => {
        if (error) {
            console.error('Subscribe error:', error);
        } else {
            console.log('Subscribed to topic successfully');
        }
    });
    
    // Subscribe to multiple topics
    client.subscribe([
        'home/livingroom/temperature',
        'home/livingroom/humidity'
    ], (error) => {
        if (!error) {
            console.log('Subscribed to multiple topics');
        }
    });
    
    // Subscribe với wildcard
    client.subscribe('home/+/temperature', (error) => {
        if (!error) {
            console.log('Subscribed with wildcard');
        }
    });
});

// Nhận message
client.on('message', (topic, message) => {
    console.log('Received message:');
    console.log('Topic:', topic);
    console.log('Message:', message.toString());
    
    try {
        const data = JSON.parse(message.toString());
        console.log('Parsed data:', data);
    } catch (e) {
        console.log('Raw message:', message.toString());
    }
});
```

### Ví dụ hoàn chỉnh: IoT Temperature Monitor

```javascript
const mqtt = require('mqtt');

class TemperatureSensor {
    constructor(location, brokerUrl) {
        this.location = location;
        this.topic = `home/${location}/temperature`;
        this.client = mqtt.connect(brokerUrl, {
            clientId: `sensor_${location}_${Math.random().toString(16).substr(2, 8)}`
        });
        
        this.setupHandlers();
    }
    
    setupHandlers() {
        this.client.on('connect', () => {
            console.log(`[${this.location}] Connected to broker`);
            this.startSending();
        });
        
        this.client.on('error', (error) => {
            console.error(`[${this.location}] Error:`, error);
        });
    }
    
    startSending() {
        // Gửi nhiệt độ mỗi 5 giây
        this.interval = setInterval(() => {
            const temperature = this.readTemperature();
            const message = JSON.stringify({
                location: this.location,
                temperature: temperature,
                unit: 'celsius',
                timestamp: new Date().toISOString()
            });
            
            this.client.publish(this.topic, message, { qos: 1 }, (error) => {
                if (!error) {
                    console.log(`[${this.location}] Published: ${temperature}°C`);
                }
            });
        }, 5000);
    }
    
    readTemperature() {
        // Simulate reading temperature (20-30°C)
        return (20 + Math.random() * 10).toFixed(1);
    }
    
    stop() {
        if (this.interval) {
            clearInterval(this.interval);
        }
        this.client.end();
    }
}

class TemperatureMonitor {
    constructor(brokerUrl) {
        this.client = mqtt.connect(brokerUrl, {
            clientId: `monitor_${Math.random().toString(16).substr(2, 8)}`
        });
        
        this.temperatures = {};
        this.setupHandlers();
    }
    
    setupHandlers() {
        this.client.on('connect', () => {
            console.log('[Monitor] Connected to broker');
            
            // Subscribe to all temperature topics
            this.client.subscribe('home/+/temperature', { qos: 1 });
        });
        
        this.client.on('message', (topic, message) => {
            try {
                const data = JSON.parse(message.toString());
                this.temperatures[data.location] = data.temperature;
                
                console.log(`[Monitor] ${data.location}: ${data.temperature}°C`);
                
                // Check for alerts
                if (parseFloat(data.temperature) > 28) {
                    console.log(`⚠️  HIGH TEMPERATURE ALERT in ${data.location}!`);
                }
            } catch (e) {
                console.error('Parse error:', e);
            }
        });
    }
    
    getCurrentTemperatures() {
        return this.temperatures;
    }
}

// Sử dụng
const broker = 'mqtt://broker.hivemq.com:1883';

// Tạo sensors
const livingRoomSensor = new TemperatureSensor('livingroom', broker);
const bedroomSensor = new TemperatureSensor('bedroom', broker);

// Tạo monitor
const monitor = new TemperatureMonitor(broker);

// Stop sau 30 giây
setTimeout(() => {
    console.log('\n=== Final Temperatures ===');
    console.log(monitor.getCurrentTemperatures());
    
    livingRoomSensor.stop();
    bedroomSensor.stop();
    process.exit(0);
}, 30000);
```

## MQTT với Java (Eclipse Paho)

### Thêm dependency (Maven)

```xml
<dependency>
    <groupId>org.eclipse.paho</groupId>
    <artifactId>org.eclipse.paho.client.mqttv3</artifactId>
    <version>1.2.5</version>
</dependency>
```

### Publisher Example

```java
import org.eclipse.paho.client.mqttv3.*;

public class MqttPublisher {
    public static void main(String[] args) {
        String broker = "tcp://broker.hivemq.com:1883";
        String clientId = "publisher_" + System.currentTimeMillis();
        String topic = "home/livingroom/temperature";
        
        try {
            MqttClient client = new MqttClient(broker, clientId);
            
            // Connection options
            MqttConnectOptions options = new MqttConnectOptions();
            options.setCleanSession(true);
            options.setConnectionTimeout(10);
            options.setKeepAliveInterval(60);
            
            // Connect
            System.out.println("Connecting to broker: " + broker);
            client.connect(options);
            System.out.println("Connected");
            
            // Create message
            String content = "{\"temperature\":25.5,\"timestamp\":" + 
                           System.currentTimeMillis() + "}";
            MqttMessage message = new MqttMessage(content.getBytes());
            message.setQos(1);
            message.setRetained(false);
            
            // Publish
            client.publish(topic, message);
            System.out.println("Message published: " + content);
            
            // Disconnect
            client.disconnect();
            System.out.println("Disconnected");
            
        } catch (MqttException e) {
            e.printStackTrace();
        }
    }
}
```

### Subscriber Example

```java
import org.eclipse.paho.client.mqttv3.*;

public class MqttSubscriber implements MqttCallback {
    private MqttClient client;
    
    public MqttSubscriber(String broker, String clientId) throws MqttException {
        client = new MqttClient(broker, clientId);
        client.setCallback(this);
    }
    
    public void connect() throws MqttException {
        MqttConnectOptions options = new MqttConnectOptions();
        options.setCleanSession(true);
        
        System.out.println("Connecting to broker...");
        client.connect(options);
        System.out.println("Connected");
    }
    
    public void subscribe(String topic) throws MqttException {
        client.subscribe(topic, 1);
        System.out.println("Subscribed to: " + topic);
    }
    
    @Override
    public void connectionLost(Throwable cause) {
        System.out.println("Connection lost: " + cause.getMessage());
    }
    
    @Override
    public void messageArrived(String topic, MqttMessage message) {
        System.out.println("Message arrived:");
        System.out.println("Topic: " + topic);
        System.out.println("Message: " + new String(message.getPayload()));
        System.out.println("QoS: " + message.getQos());
    }
    
    @Override
    public void deliveryComplete(IMqttDeliveryToken token) {
        // Not used for subscriber
    }
    
    public static void main(String[] args) {
        String broker = "tcp://broker.hivemq.com:1883";
        String clientId = "subscriber_" + System.currentTimeMillis();
        
        try {
            MqttSubscriber subscriber = new MqttSubscriber(broker, clientId);
            subscriber.connect();
            subscriber.subscribe("home/livingroom/temperature");
            
            // Keep running
            Thread.sleep(60000);
            
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```

### IoT Device Example

```java
import org.eclipse.paho.client.mqttv3.*;
import org.json.JSONObject;
import java.util.Random;

public class IoTDevice implements MqttCallback {
    private MqttClient client;
    private String location;
    private String topic;
    private Random random = new Random();
    
    public IoTDevice(String broker, String location) throws MqttException {
        this.location = location;
        this.topic = "home/" + location + "/temperature";
        
        String clientId = "device_" + location + "_" + System.currentTimeMillis();
        client = new MqttClient(broker, clientId);
        client.setCallback(this);
    }
    
    public void connect() throws MqttException {
        MqttConnectOptions options = new MqttConnectOptions();
        options.setCleanSession(true);
        options.setKeepAliveInterval(60);
        
        // Last Will and Testament
        String lwt = "{\"status\":\"offline\",\"location\":\"" + location + "\"}";
        options.setWill("home/status", lwt.getBytes(), 1, true);
        
        client.connect(options);
        System.out.println("[" + location + "] Connected to broker");
    }
    
    public void startSendingData() {
        Thread thread = new Thread(() -> {
            try {
                while (client.isConnected()) {
                    double temperature = 20 + random.nextDouble() * 10;
                    
                    JSONObject json = new JSONObject();
                    json.put("location", location);
                    json.put("temperature", String.format("%.1f", temperature));
                    json.put("unit", "celsius");
                    json.put("timestamp", System.currentTimeMillis());
                    
                    MqttMessage message = new MqttMessage(json.toString().getBytes());
                    message.setQos(1);
                    
                    client.publish(topic, message);
                    System.out.println("[" + location + "] Published: " + 
                                     String.format("%.1f", temperature) + "°C");
                    
                    Thread.sleep(5000);
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        });
        thread.start();
    }
    
    @Override
    public void connectionLost(Throwable cause) {
        System.out.println("[" + location + "] Connection lost: " + 
                         cause.getMessage());
    }
    
    @Override
    public void messageArrived(String topic, MqttMessage message) {
        // Handle incoming messages if needed
    }
    
    @Override
    public void deliveryComplete(IMqttDeliveryToken token) {
        // Delivery confirmed
    }
    
    public static void main(String[] args) {
        String broker = "tcp://broker.hivemq.com:1883";
        
        try {
            IoTDevice livingRoom = new IoTDevice(broker, "livingroom");
            livingRoom.connect();
            livingRoom.startSendingData();
            
            IoTDevice bedroom = new IoTDevice(broker, "bedroom");
            bedroom.connect();
            bedroom.startSendingData();
            
            // Keep running
            Thread.sleep(60000);
            
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```

## Public MQTT Brokers để test

- **HiveMQ**: `broker.hivemq.com:1883`
- **Eclipse**: `mqtt.eclipseprojects.io:1883`
- **Mosquitto**: `test.mosquitto.org:1883`

## Best Practices

1. **Use meaningful topic names**: Hierarchical, descriptive
2. **Choose appropriate QoS**: Balance between reliability và performance
3. **Implement reconnection logic**: Handle network issues
4. **Use Last Will**: Notify when device goes offline
5. **Secure your connection**: Use TLS/SSL in production
6. **Monitor message size**: Keep payloads small
7. **Use persistent sessions** khi cần thiết

## Kết luận

MQTT là giao thức lý tưởng cho IoT:
- **Lightweight**: Phù hợp với thiết bị hạn chế
- **Reliable**: QoS levels đảm bảo delivery
- **Scalable**: Pub/Sub pattern dễ mở rộng
- **Flexible**: Wildcards cho topic subscription

MQTT được sử dụng rộng rãi trong smart home, industrial IoT, và các ứng dụng real-time messaging!
