# Connecting to a Database

This project is a basic Express.js server that connects to a MongoDB Atlas database using the official MongoDB Node.js driver (MongoClient). It demonstrates how to securely use environment variables and verify a database connection through a simple API endpoint.

## Features

- Express server setup
- MongoDB connection using MongoClient
- Environment variable configuration with dotenv
- GET route to test database connection

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- MongoDB Node Driver (MongoClient)
- dotenv

## Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/DiyBookOfLife/connecting-a-database.git
cd connecting-a-database
```

2. Install dependencies:

```bash
npm install express mongodb dotenv
```

3. Create a `.env` file in the root directory:

```bash
MONGO_URI=your_mongodb_connection_string
```

4. Start the server:

```bash
node server.js
```

5. Test the endpoint:

```bash
http://localhost:7050/
```

## API Endpoint

### GET /

Returns a success message if the database connection is successful.

**Success Response:**

```json
{
  "message": "Successfully connected to the database!"
}
```

**Error Response:**

```json
{
  "message": "Failed to connect to the database."
}
```

## Notes

- MongoDB Atlas is used as the cloud database.
- IP access and database user permissions must be configured in Atlas.
- The connection string should be stored securely in a `.env` file.
