# Questionnaire System

A modern questionnaire system built with Next.js, TypeScript, Tailwind CSS, and MongoDB. Create and manage questionnaires with multiple question types including multiple selection, single choice, text inputs, and dropdown selections.

## Features

- 🎯 **Multiple Question Types**: Support for 5 different question types
  - Single Line Text
  - Paragraph Text
  - Single Choice (Radio buttons)
  - Multiple Selection (Checkboxes)
  - Select One (Dropdown)

- 🎨 **Modern UI**: Clean and responsive design with Tailwind CSS
- 📱 **Mobile Friendly**: Responsive design that works on all devices
- 🔧 **Easy Management**: Intuitive question builder interface
- 💾 **Data Storage**: MongoDB integration for reliable data storage
- ⚡ **Fast Performance**: Built with Next.js for optimal performance

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Icons**: Lucide React
- **Styling**: Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd questionnaire-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/questionnaire
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system or update the connection string to point to MongoDB Atlas.

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Creating a Questionnaire

1. Click "Create New" on the dashboard
2. Enter a title and description for your questionnaire
3. Click "Create & Add Questions"

### Adding Questions

1. In the question builder, enter your question text
2. Select the question type from the dropdown
3. For choice-based questions, add options using the "Add Option" button
4. Mark as required if needed
5. Click "Add Question"

### Question Types

- **Single Line Text**: For short text responses
- **Paragraph Text**: For longer text responses  
- **Single Choice**: Radio buttons for selecting one option
- **Multiple Selection**: Checkboxes for selecting multiple options
- **Select One**: Dropdown menu for selecting one option

### Sharing Questionnaires

1. Go to your questionnaire builder
2. Click "Preview" to see how it looks to respondents
3. Share the questionnaire URL with your audience

### Viewing Responses

Responses are automatically stored in MongoDB. You can access them via the API or build additional views to analyze the data.

## API Endpoints

### Questionnaires
- `GET /api/questionnaires` - Get all questionnaires
- `POST /api/questionnaires` - Create a new questionnaire
- `GET /api/questionnaires/[id]` - Get a specific questionnaire
- `PUT /api/questionnaires/[id]` - Update a questionnaire
- `DELETE /api/questionnaires/[id]` - Delete a questionnaire

### Questions
- `GET /api/questions?questionnaireId=[id]` - Get questions for a questionnaire
- `POST /api/questions` - Create a new question
- `PUT /api/questions/[id]` - Update a question
- `DELETE /api/questions/[id]` - Delete a question

### Submissions
- `GET /api/submissions?questionnaireId=[id]` - Get submissions for a questionnaire
- `POST /api/submissions` - Submit questionnaire responses

## Database Schema

### Questionnaire
```typescript
{
  title: string;
  description?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### Question
```typescript
{
  questionText: string;
  questionType: 'multiple-selection' | 'single-choice' | 'single-line-text' | 'paragraph-text' | 'select-one';
  options?: { id: string; text: string; }[];
  required: boolean;
  order: number;
  questionnaireId: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Submission
```typescript
{
  questionnaireId: string;
  answers: {
    questionId: string;
    questionType: string;
    value: string | string[];
  }[];
  submittedAt: Date;
  ipAddress?: string;
  userAgent?: string;
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.