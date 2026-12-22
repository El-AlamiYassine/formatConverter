# 🚀 FormatConverter

**FormatConverter** is a web-based application that allows users to convert data between different formats: **JSON, XML, and YAML**.

The project is built using a **Microservices Architecture** with Spring Boot for the backend and React.js for the frontend. An API Gateway centralizes communication between the frontend and backend microservices.

## ✨ Features

- 🔄 **JSON to XML** – Convert JSON data into XML format.
- 🔄 **YAML to XML** – Convert YAML data into XML format.
- 🔄 **XML to JSON** – Convert XML data into JSON format.
- 🔄 **XML to YAML** – Convert XML data into YAML format.
- ⚡ **REST API** – Expose conversion functionalities through REST endpoints.
- 🏗️ **Microservices Architecture** – Independent services for better modularity and maintainability.
- 🌐 **Web Interface** – User-friendly interface built with React.js.

## 🏗️ Architecture

The application follows a microservices architecture composed of four backend components:

| Component | Responsibility | Port |
|---|---|---|
| API Gateway | Centralizes and routes requests | 8080 |
| XML Service | JSON → XML, YAML → XML | 8081 |
| JSON Service | XML → JSON | 8082 |
| YAML Service | XML → YAML | 8083 |

### Architecture Diagram

```text
                 CLIENT
                   |
                   v
             REACT FRONTEND
                   |
                   v
             API GATEWAY
                :8080
                   |
          +--------+--------+
          |        |        |
          v        v        v
      XML Service JSON Service YAML Service
        :8081       :8082       :8083
          |           |           |
          v           v           v
       JSON/YAML     XML          XML
        to XML     to JSON      to YAML
```

## 🛠️ Technologies

### Backend
- Java 21
- Spring Boot
- Spring Cloud Gateway
- Maven
- REST API
- Jackson (XML/YAML processing)

### Frontend
- React.js
- Vite
- JavaScript (ES6+)
- Axios
- CSS3
- Lucide React

## 📂 Project Structure

```text
formatConverter/
│
├── backend/
│   ├── api-gateway/
│   ├── xml-service/
│   ├── json-service/
│   └── yaml-service/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/El-AlamiYassine/formatConverter.git

cd formatConverter
```

### 2. Start the Backend

Make sure Java 21 and Maven are installed.

Start each microservice in a separate terminal.

**XML Service:**

```bash
cd backend/xml-service
mvn spring-boot:run
```

**JSON Service:**

```bash
cd backend/json-service
mvn spring-boot:run
```

**YAML Service:**

```bash
cd backend/yaml-service
mvn spring-boot:run
```

**API Gateway:**

```bash
cd backend/api-gateway
mvn spring-boot:run
```

Make sure all four services are running before using the application.

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

Open the URL provided by Vite in your browser.

## 🔗 API Endpoints

All requests are sent through the API Gateway.

Base URL:

```text
http://localhost:8080
```

| Method | Endpoint | Conversion |
|---|---|---|
| POST | `/convert/json-to-xml` | JSON → XML |
| POST | `/convert/yaml-to-xml` | YAML → XML |
| POST | `/convert/xml-to-json` | XML → JSON |
| POST | `/convert/xml-to-yaml` | XML → YAML |

The frontend communicates exclusively with the API Gateway, which forwards requests to the appropriate microservice.

## 🔄 How It Works

1. The user selects the source and target data formats.
2. The user enters the data to convert.
3. The React frontend sends an HTTP request to the API Gateway.
4. The API Gateway identifies the appropriate microservice.
5. The microservice processes the conversion.
6. The converted data is returned through the API Gateway.
7. The frontend displays the conversion result.

## 🎯 Project Objectives

This project aims to demonstrate:

- Practical implementation of Microservices Architecture.
- Communication between independent Spring Boot services.
- API Gateway implementation using Spring Cloud Gateway.
- RESTful API development and integration.
- Frontend and backend integration using React.js and Axios.
- Data transformation between JSON, XML, and YAML formats.

## 👨‍💻 Author

**Yassine El Alami**