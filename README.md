# VaultJSON 🚀

A sleek, robust, and lightning-fast JSON storage service. Store arbitrary JSON data and retrieve it anytime using unique UUIDs.

---

## 🛠️ Features

-   **Persistent Storage**: Data is saved on-disk for maximum reliability.
-   **Unique IDs**: Automatically generates UUIDs for every stored JSON object.
-   **Validation**: Built-in JSON format verification.
-   **Size Limits**: Prevents abuse by enforcing a **1MB size cap** per entry.
-   **Modern UI**: Glassmorphic, dark-mode web interface for easy interaction.

---

## 🛰️ API Endpoints

### 1. Store Data
-   **Endpoint**: `/api/store`
-   **Method**: `POST`
-   **Body**: Any valid JSON object.
-   **Response**: 
    ```json
    {
      "id": "c1f7a2b9-6b5d-4e8a-9c7f-ad1e2b3c4d5e",
      "status": "success",
      "message": "Data stored successfully."
    }
    ```

### 2. Retrieve Data
-   **Endpoint**: `/api/retrieve/:id`
-   **Method**: `GET`
-   **Response**: The originally stored JSON or an error message.

---

## ⚙️ Technical Details

-   **Backend**: Node.js & Express
-   **Frontend**: Vanilla HTML5, CSS3, & Modern JS
-   **Storage Logic**:
    -   Data is stored in the `/data` directory as individual GUID-named JSON files.
    -   Middleware (`express.json`) limits incoming payloads.
    -   Storage is asynchronous using `fs-extra` for non-blocking I/O.

---

## 🚀 Getting Started

1.  **Clone or Download**: Ensure you have Node.js installed.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Start the server**:
    ```bash
    npm start
    ```
4.  **Open in browser**: Visit [http://localhost:3000](http://localhost:3000)

---

## 🛡️ Security & Performance
-   No external database required (filesystem-based).
-   Input sanitization handled via JSON parsing.
-   Content-size headers prevent excessive memory consumption.
