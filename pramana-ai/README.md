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
2. **Detector Agent**: Identifies potential misinformation patterns
3. **Verification Agent**: Fact-checks content against trusted sources
4. **Educator Agent**: Generates educational content to help users understand misinformation
5. **Output Agent**: Formats the response for the frontend

## Getting Started

### Frontend Setup

```bash
# Navigate to project directory
cd pramana-ai

# Install dependencies
npm install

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
