# Pramana AI Backend

This is the backend service for Pramana AI, a document verification and analysis platform that uses AI to extract and analyze text from various sources.

## Features

- Text verification and analysis
- File upload and processing (images and PDFs)
- URL content verification
- Integration with Google's Gemini API for AI-powered analysis

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google API Key for Gemini API

## Setup

1. Clone the repository

```bash
git clone <repository-url>
cd pramana-ai/backend
```

2. Install dependencies

```bash
npm install
```

3. Configure environment variables

Create a `.env` file in the root directory with the following variables:

```
PORT=5000
NODE_ENV=development
GOOGLE_API_KEY=your_google_api_key_here
```

You can use the `.env.example` file as a template.

4. Start the development server

```bash
npm run dev
```

The server will start on port 5000 (or the port specified in your .env file).

## API Endpoints

### Health Check

```
GET /api/health
```

Returns the status of the API server.

### Text Verification

```
POST /api/verification/text
```

Verifies and analyzes text content.

**Request Body:**

```json
{
  "text": "Content to verify"
}
```

### File Verification

```
POST /api/verification/file
```

Uploads and analyzes a file (image or PDF).

**Request Body:**
Form data with a file field named 'file'.

### URL Verification

```
POST /api/verification/url
```

Fetches and analyzes content from a URL.

**Request Body:**

```json
{
  "url": "https://example.com/article"
}
```

## API Integration

### Google Gemini API Integration

The backend uses Google's Gemini API for AI-powered analysis of text and documents. To integrate with this API:

1. Obtain a Google API key from the [Google AI Studio](https://makersuite.google.com/app/apikey)

2. Add your API key to the `.env` file:

```
GOOGLE_API_KEY=your_api_key_here
```

## Docker Setup

### Prerequisites

- Docker Desktop installed and running
- Docker Compose installed

### Running with Docker

The backend can be run as a Docker container either independently or as part of the full application stack.

#### Running as Part of the Full Stack

1. Navigate to the project root directory:

```bash
cd /path/to/PRAMANA
```

2. Build and start the containers:

```bash
docker-compose up --build
```

This will start both the frontend and backend services.

#### Running Backend Container Only

1. Navigate to the backend directory:

```bash
cd /path/to/pramana-ai/backend
```

2. Build the Docker image:

```bash
docker build -t pramana-backend .
```

3. Run the container:

```bash
docker run -p 5000:5000 --env-file .env pramana-backend
```

### Troubleshooting Docker Issues

If you encounter the error:
```
error during connect: in the default daemon configuration on Windows, the docker client must be run with elevated privileges to connect
```

Make sure:
1. Docker Desktop is running
2. Run your command prompt or PowerShell as Administrator
3. Docker service is properly installed and running

For other Docker-related issues, check:
- Docker Desktop is properly installed
- You have sufficient permissions
- The Docker daemon is running

GOOGLE_API_KEY=your_api_key_here
```

3. The integration is already set up in the `inputService.js` file, which handles:
   - Converting files to base64 format
   - Sending requests to the Gemini API
   - Processing and extracting results

## Project Structure

```
/backend
  /src
    /controllers      # Request handlers
    /middlewares      # Express middlewares
    /routes           # API route definitions
    /services         # Business logic
    /utils            # Helper functions
    index.js          # Entry point
  /uploads            # Temporary file storage
  .env                # Environment variables
  package.json        # Dependencies and scripts
```

## Development

### Running Tests

```bash
npm test
```

### Linting

```bash
npm run lint
```

## Deployment

For production deployment:

```bash
npm run build
npm start
```

Or use Docker:

```bash
docker-compose up -d
```

## License

[MIT](LICENSE)