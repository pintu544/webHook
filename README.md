# Image Processing Webhook Server
**Created By:** maintainer  
**Last Updated:** 2025-02-18 16:30:10 UTC

## Overview
This webhook server is designed to receive and process notifications from the image processing service. It logs all incoming webhook events and provides a health check endpoint for monitoring.

## Features
- Webhook endpoint for receiving image processing notifications
- Health check endpoint
- Request logging
- CORS support
- Docker support
- Error handling and logging

## Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)
- Docker (optional, for containerization)

## Installation

### Local Development
1. Clone the repository:
```bash
git clone [https://github.com/pintu544/webHook](https://github.com/pintu544/webHook)
cd webhook
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=3001
NODE_ENV=development
```

4. Start the server:
```bash
# Development mode with hot reload
npm run dev

# Production mode
npm start
```

### Docker Deployment
1. Build the Docker image:
```bash
docker build -t image-processing-webhook .
```

2. Run the container:
```bash
docker run -p 3001:3001 -d image-processing-webhook
```

## API Endpoints

### Webhook Endpoint
- **URL:** `/webhook`
- **Method:** `POST`
- **Content-Type:** `application/json`

#### Request Body Example:
```json
{
  "requestId": "a145d70a-8987-4b23-b078-cf9004cc6eb9",
  "status": "completed",
  "timestamp": "2025-02-18T16:30:10Z",
  "user": "maintainer"
}
```

#### Success Response:
```json
{
  "success": true,
  "message": "Webhook received successfully",
  "timestamp": "2025-02-18T16:30:10Z"
}
```

#### Error Response:
```json
{
  "success": false,
  "message": "Error processing webhook",
  "error": "Error details"
}
```

### Health Check Endpoint
- **URL:** `/health`
- **Method:** `GET`

#### Response:
```json
{
  "status": "healthy",
  "timestamp": "2025-02-18T16:30:10Z",
  "user": "maintainer"
}
```

## Testing

### Using cURL
```bash
curl -X POST http://localhost:3001/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "requestId": "test-123",
    "status": "completed",
    "timestamp": "2025-02-18T16:30:10Z",
    "user": "maintainer"
  }'
```

### Health Check
```bash
curl [https://webhook-f2o5.onrender.com/health](https://webhook-f2o5.onrender.com/health)/health
```

## Logs
Logs are stored in the `src/logs` directory:
- `webhook.log`: Contains all webhook event logs
- Console output: Real-time webhook notifications and errors

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port number | 3001 |
| NODE_ENV | Environment (development/production) | development |

## Directory Structure
```
project/
├── src/
│   ├── webhookServer.js
│   └── logs/
│       └── webhook.log
├── package.json
├── package-lock.json
├── Dockerfile
├── .env
└── README.md
```

## Integration with Image Processing Service

1. Deploy the webhook server
2. Update the image processing service's `.env` file:
```env
WEBHOOK_URL=[https://webhook-f2o5.onrender.com/webhook](https://webhook-f2o5.onrender.com/health)
```

## Monitoring and Maintenance

### Health Check
Monitor the server's health by calling the health check endpoint:
```bash
curl http://localhost:3001/health
```

### Log Monitoring
```bash
# View real-time logs
tail -f src/logs/webhook.log
```

## Security Considerations
- Use HTTPS in production
- Implement authentication for the webhook endpoint
- Regularly update dependencies
- Monitor server resources
- Back up log files regularly

## Troubleshooting

### Common Issues and Solutions

1. **Server won't start**
   - Check if port 3001 is already in use
   - Verify environment variables
   - Check log files for errors

2. **Webhook not receiving events**
   - Verify the webhook URL in the image processing service
   - Check network connectivity
   - Verify firewall settings

3. **Logs not being written**
   - Check file permissions
   - Verify log directory exists
   - Check available disk space

