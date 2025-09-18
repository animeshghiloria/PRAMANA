# PRAMANA AI - Combat Misinformation

PRAMANA AI is a comprehensive platform designed to combat misinformation by leveraging AI to verify content, educate users, and promote media literacy. The platform uses a multi-agent system to process, analyze, and verify content while providing educational resources to help users identify misinformation in the future.

This project is built with [Next.js](https://nextjs.org) and bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Project Structure

The project is organized into two main components:

### Frontend (Next.js + React + Tailwind CSS)

- `/src/app`: Next.js app router pages
  - `/`: Landing page with content verification form
  - `/results`: Results page showing verification details
  - `/knowledge-hub`: Educational resources and media literacy content
- `/src/components`: Reusable UI components

### Backend (Node.js + Express)

- `/backend/src/routes`: API route definitions
- `/backend/src/controllers`: Request handlers
- `/backend/src/services`: Business logic organized by agent
  - `inputService.js`: Processes user input (text, files, URLs)
  - `detectorService.js`: Analyzes content for misinformation patterns
  - `verificationService.js`: Verifies content against trusted sources
  - `educatorService.js`: Generates educational content
  - `outputService.js`: Formats response for frontend
- `/backend/src/models`: Data models
- `/backend/src/utils`: Utility functions

## Agent Architecture

PRAMANA AI uses a multi-agent system with specialized roles:

1. **Input Agent**: Processes and normalizes user input (text, images, PDFs, URLs)
   - Integrates with Google's Gemini API for AI-powered analysis
2. **Detector Agent**: Identifies potential misinformation patterns
3. **Verification Agent**: Fact-checks content against trusted sources
4. **Educator Agent**: Generates educational content to help users understand misinformation
5. **Output Agent**: Formats the response for the frontend

## Docker Deployment

### Prerequisites

- Docker Desktop installed and running
- Docker Compose installed

### Running with Docker

1. **Make sure Docker Desktop is running**
   - On Windows, run Docker Desktop as Administrator

2. **Navigate to the project root directory**:
   ```bash
   cd path/to/PRAMANA
   ```

3. **Build and start the containers**:
   ```bash
   docker-compose up --build
   ```

4. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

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

## API Integration

### Google Gemini API

The backend integrates with Google's Gemini API for AI-powered analysis of text and documents:

1. **Setup**:
   - Obtain a Google API key from the [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Add your API key to the backend `.env` file as `GOOGLE_API_KEY=your_api_key_here`

2. **Implementation**:
   - The integration is set up in the `inputService.js` file
   - Files are converted to base64 format for the API
   - Requests are sent to the Gemini API endpoint
   - Results are processed and extracted for further analysis

## Getting Started

### Backend Setup

```bash
# Navigate to backend directory
cd pramana-ai/backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOL
PORT=5000
NODE_ENV=development
GOOGLE_API_KEY=your_google_api_key_here
EOL

# Run development server
npm run dev
```

## Testing File Upload Functionality

A dedicated test page is available to test the file upload functionality with the Google Gemini API integration:

1. Ensure both backend and frontend servers are running
2. Navigate to http://localhost:3000/test-upload in your browser
3. Upload an image or document file
4. Click the "Upload" button
5. View the extracted text and analysis results from the Google Gemini API

### Frontend Setup

```bash
# Navigate to project directory
cd pramana-ai

# Install dependencies
npm install

# Create .env.local file
echo "NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api" > .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a custom font.

### Backend Setup

```bash
# Navigate to backend directory
cd pramana-ai/backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env with your configuration

# Run development server
npm run dev
```

The backend API will be available at http://localhost:5000

## API Endpoints

- `POST /api/verification/text`: Verify text content
- `POST /api/verification/file`: Verify file content (image or PDF)
- `POST /api/verification/url`: Verify content from URL
- `GET /api/health`: Health check endpoint

## Deployment

### Frontend

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

### Backend

The backend can be deployed to Google Cloud Run or similar services.

## Future Enhancements

- Integration with fact-checking databases
- Machine learning models for improved detection
- User accounts and history tracking
- Mobile application
- Browser extension for real-time verification

## License

ISC
