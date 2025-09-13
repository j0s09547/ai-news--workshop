# Database Schema Documentation

## Overview
This document describes the MongoDB database schema implemented in the AI News Hub application. The schema uses MongoDB's native validation features to enforce data integrity at the database level.

## Collections

### 1. Articles Collection

**Purpose**: Stores news articles with AI-generated content and metadata.

#### Schema Structure
```javascript
{
  // Article Details
  title: String (required, 1-500 chars),
  coverImage: String (required, valid URL),
  publisherName: String (required, 1-100 chars),
  publisherLogo: String (required, valid URL),
  authorName: String (required, 1-100 chars),
  datePosted: Date (required),
  
  // AI Content
  quickSummary: String (required, 10-500 chars),
  detailedSummary: String (required, 50-2000 chars),
  whyItMatters: String (required, 50-1000 chars),
  
  // Metadata
  sourceUrl: String (required, valid URL, unique),
  category: String (required, enum: ["AI", "Technology", "Startups", "Funding", "Machine Learning"]),
  createdAt: Date (required),
  updatedAt: Date (required)
}
```

#### Validation Rules
- **title**: Must be a non-empty string with maximum 500 characters
- **coverImage**: Must be a valid HTTP/HTTPS URL
- **publisherName**: Must be a non-empty string with maximum 100 characters
- **publisherLogo**: Must be a valid HTTP/HTTPS URL
- **authorName**: Must be a non-empty string with maximum 100 characters
- **datePosted**: Must be a valid date
- **quickSummary**: Must be 10-500 characters
- **detailedSummary**: Must be 50-2000 characters
- **whyItMatters**: Must be 50-1000 characters
- **sourceUrl**: Must be a valid HTTP/HTTPS URL and be unique
- **category**: Must be one of: "AI", "Technology", "Startups", "Funding", "Machine Learning"
- **createdAt**: Must be a valid date
- **updatedAt**: Must be a valid date

#### Indexes
- `category_1`: For filtering by category
- `datePosted_-1`: For sorting by publication date (newest first)
- `sourceUrl_1`: Unique index for source URL
- `createdAt_-1`: For sorting by creation date (newest first)

### 2. Chats Collection

**Purpose**: Stores chat sessions between users and the AI chatbot for specific articles.

#### Schema Structure
```javascript
{
  // Session Info
  sessionId: String (required, 1-100 chars),
  articleId: ObjectId (required, references articles._id),
  
  // Messages
  messages: Array (required, min 0 items),
    [
      {
        text: String (required, 1-2000 chars),
        isUser: Boolean (required),
        timestamp: Date (required)
      }
    ],
  
  // Metadata
  articleTitle: String (required, 1-500 chars),
  createdAt: Date (required),
  updatedAt: Date (required)
}
```

#### Validation Rules
- **sessionId**: Must be a non-empty string with maximum 100 characters
- **articleId**: Must be a valid ObjectId
- **messages**: Must be an array of message objects
  - **text**: Must be 1-2000 characters
  - **isUser**: Must be a boolean value
  - **timestamp**: Must be a valid date
- **articleTitle**: Must be a non-empty string with maximum 500 characters
- **createdAt**: Must be a valid date
- **updatedAt**: Must be a valid date

#### Indexes
- `sessionId_1`: For finding chats by session
- `articleId_1`: For finding chats by article
- `createdAt_-1`: For sorting by creation date (newest first)

## Native MongoDB Validation

Both collections use MongoDB's native `$jsonSchema` validation with:
- **validationLevel**: `strict` - All documents must pass validation
- **validationAction**: `error` - Invalid documents are rejected with an error

## Sample Data

### Sample Article Document
```javascript
{
  "_id": ObjectId("..."),
  "title": "OpenAI Releases GPT-4 Turbo with Enhanced Reasoning Capabilities",
  "coverImage": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
  "publisherName": "TechCrunch",
  "publisherLogo": "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
  "authorName": "Sarah Chen",
  "datePosted": ISODate("2024-01-15T00:00:00.000Z"),
  "quickSummary": "OpenAI unveils GPT-4 Turbo with significantly improved reasoning abilities, faster processing, and enhanced multimodal capabilities for enterprise applications.",
  "detailedSummary": "OpenAI has officially launched GPT-4 Turbo, representing a major leap forward in artificial intelligence technology...",
  "whyItMatters": "This breakthrough represents a significant step toward more capable and reliable AI systems...",
  "sourceUrl": "https://techcrunch.com/2024/01/15/openai-gpt-4-turbo",
  "category": "AI",
  "createdAt": ISODate("2025-09-12T22:46:51.000Z"),
  "updatedAt": ISODate("2025-09-12T22:46:51.000Z")
}
```

### Sample Chat Document
```javascript
{
  "_id": ObjectId("..."),
  "sessionId": "session_12345",
  "articleId": ObjectId("..."),
  "messages": [
    {
      "text": "What are the key features of GPT-4 Turbo?",
      "isUser": true,
      "timestamp": ISODate("2025-09-12T22:46:51.000Z")
    },
    {
      "text": "GPT-4 Turbo offers enhanced reasoning capabilities, faster processing, and improved multimodal understanding...",
      "isUser": false,
      "timestamp": ISODate("2025-09-12T22:46:51.000Z")
    }
  ],
  "articleTitle": "OpenAI Releases GPT-4 Turbo with Enhanced Reasoning Capabilities",
  "createdAt": ISODate("2025-09-12T22:46:51.000Z"),
  "updatedAt": ISODate("2025-09-12T22:46:51.000Z")
}
```

## Verification Commands

### Setup Database
```bash
npm run setup-database
```

### Verify Database
```bash
npm run verify-database
```

### Test Connections
```bash
npm run test-connections
```

## MongoDB Atlas Dashboard

To view the collections in MongoDB Atlas:
1. Navigate to your MongoDB Atlas cluster
2. Click on "Browse Collections"
3. You should see "articles" and "chats" collections
4. Click on each collection to view documents and validation rules
5. The validation rules are visible in the collection schema tab

## Data Integrity

The native MongoDB validation ensures:
- All required fields are present
- Data types match the schema
- String lengths are within specified limits
- URLs are properly formatted
- Categories are from the allowed enum values
- Dates are valid
- ObjectIds are properly formatted
- Arrays contain valid objects with required fields

This provides robust data integrity at the database level, preventing invalid data from being stored regardless of how the application attempts to insert it.
