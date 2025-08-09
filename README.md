# Codex API

A powerful REST API built with **Hono**, **TypeScript**, and **Zod** for schema validation and OpenAPI documentation.

## Features

- 🚀 **Fast & Lightweight** - Built with Hono framework for exceptional performance
- 📝 **Type-Safe** - Full TypeScript support with strong typing
- 🔍 **Schema Validation** - Request/response validation using Zod
- 📊 **OpenAPI Documentation** - Auto-generated API docs with Scalar UI
- 🎨 **Beautiful Docs UI** - Custom-styled documentation interface
- ⚡ **Hot Reload** - Development server with file watching

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Hono
- **Language**: TypeScript
- **Validation**: Zod
- **Documentation**: OpenAPI 3.0 + Scalar
- **Build Tool**: TypeScript Compiler (tsc)
- **Dev Server**: tsx

## API Endpoints

### Greeting
- `GET /hello?name={string}` - Get a personalized greeting message

### Users
- `GET /users` - Retrieve all users
- `POST /users` - Create a new user

### Documentation
- `GET /docs` - Interactive API documentation
- `GET /openapi.json` - OpenAPI specification

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vms361
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server with hot reload:
```bash
npm run dev
```

The server will start at `http://localhost:3000`

### Production

1. Build the project:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## API Documentation

Once the server is running, you can access:

- **Interactive Documentation**: http://localhost:3000/docs
- **OpenAPI Spec**: http://localhost:3000/openapi.json

## Project Structure

```
├── index.ts          # Main application file
├── package.json      # Project dependencies and scripts
├── tsconfig.json     # TypeScript configuration
├── README.md         # Project documentation
└── .gitignore        # Git ignore rules
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run tests (placeholder)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port number | `3000` |

## API Examples

### Get Greeting
```bash
curl "http://localhost:3000/hello?name=World"
```

Response:
```json
{
  "message": "Hello, World!"
}
```

### Get Users
```bash
curl "http://localhost:3000/users"
```

Response:
```json
{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2025-08-10T12:00:00.000Z"
    }
  ],
  "total": 1
}
```

### Create User
```bash
curl -X POST "http://localhost:3000/users" \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Smith", "email": "jane@example.com"}'
```

Response:
```json
{
  "id": 123,
  "name": "Jane Smith",
  "email": "jane@example.com",
  "createdAt": "2025-08-10T12:00:00.000Z"
}
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Support

For support, please open an issue in the GitHub repository.
