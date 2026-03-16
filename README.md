# Calendar Gen

Calendar Gen is an intelligent syllabus processing tool that automatically extracts important academic dates and schedules from course syllabi and integrates them with your Google Calendar.

## What it does

Calendar Gen takes multiple syllabus PDFs as input and uses Anthropic's Claude API to:

- **Extract due dates**: Automatically identifies assignment deadlines, project due dates, and submission requirements
- **Identify exam dates**: Finds midterm exams, final exams, quiz dates, and test schedules  
- **Parse course events**: Extracts important course milestones, presentation dates, and academic deadlines
- **Smart categorization**: Organizes events by type (assignment, exam, quiz, project, etc.)
- **Google Calendar integration**: Uses Google Calendar API to automatically create calendar events
- **Batch processing**: Handles multiple syllabi at once for complete semester planning

## How it works

1. **Upload syllabi**: Drop multiple PDF syllabi from your courses
2. **AI processing**: Claude analyzes each document to extract dates and events
3. **Smart parsing**: The AI identifies context around dates (what type of event, course name, etc.)
4. **Calendar integration**: Automatically creates properly categorized Google Calendar events
5. **Review and sync**: One-click to add all academic deadlines to your personal calendar

## Technology Stack

- **Frontend**: React with TypeScript
- **AI Processing**: Anthropic Claude API for document analysis and date extraction
- **Calendar Integration**: Google Calendar API
- **File Processing**: PDF parsing and text extraction
- **Authentication**: Google OAuth for calendar access

## Benefits

- **No manual entry**: Eliminates the tedious task of manually transcribing dates from syllabi
- **Semester overview**: Get a complete view of your academic commitments at once  
- **Never miss deadlines**: All important dates automatically sync to your primary calendar
- **Smart organization**: Events are properly categorized and titled for easy identification
- **Time-saving**: What used to take hours now takes minutes

## Setup (When Implemented)

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure API Keys**
   Create a `.env` file in the root directory:
   ```
   REACT_APP_ANTHROPIC_API_KEY=your_claude_api_key_here
   REACT_APP_GOOGLE_CLIENT_ID=your_google_oauth_client_id
   REACT_APP_GOOGLE_CLIENT_SECRET=your_google_oauth_secret
   ```

3. **Start Development Server**
   ```bash
   npm start
   ```

## API Requirements

### Anthropic Claude API
- **Service**: Claude for document analysis and date extraction
- **Model**: Claude-3 (or latest available)
- **Purpose**: Parse PDF content and extract structured date information

### Google Calendar API
- **Service**: Calendar API v3
- **Authentication**: OAuth 2.0
- **Purpose**: Create and manage calendar events
- **Scopes**: calendar.events (to create/modify events)

## Status

🚧 **Currently in development** - Coming soon!

This project is being built to solve the common student problem of managing multiple course schedules and deadlines across different syllabi formats and structures.

## Development

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```