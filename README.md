# TubeForge AI

A powerful web application that generates optimized YouTube long-form & Shorts scripts, titles, descriptions, tags, and shot lists from a single topic input using OpenAI's GPT-4o-mini.

## Features

- 🎬 **Long-Form Script Generation** - Complete YouTube video scripts with hooks, sections, B-roll suggestions, and CTAs
- 📱 **YouTube Shorts Scripts** - Viral short-form content optimized for 45-second videos
- 🎯 **SEO Optimization** - Auto-generated titles, descriptions, and tags
- 📋 **Shot Lists** - Detailed visual planning with timestamps
- 💾 **Project History** - Save and revisit past generations
- 📤 **Export Options** - Download as TXT or JSON files
- 🌙 **Dark Mode UI** - Clean, modern interface with Tailwind CSS

## Tech Stack

- **Backend**: Python + Flask 3.0
- **Frontend**: HTML5 + Tailwind CSS (CDN) + Vanilla JavaScript
- **Database**: Replit DB (key-value storage)
- **AI**: OpenAI API with GPT-4o-mini
- **Environment**: Python 3.10+

## File Structure

```
├── app.py                 # Flask server + AI logic + routes
├── requirements.txt       # Python dependencies
├── static/
│   ├── css/style.css     # Custom styles
│   └── js/app.js         # Frontend JavaScript
├── templates/
│   └── index.html        # Main UI template
└── README.md             # This file
```

## Setup Instructions for Replit

### 1. Create a New Repl
- Go to [Replit](https://replit.com)
- Click "Create Repl"
- Select **Python** as the template
- Name it "tubeforge-ai"

### 2. Add Your OpenAI API Key
- Click on the **Secrets** tab (lock icon) in the left sidebar
- Add a new secret:
  - Key: `OPENAI_API_KEY`
  - Value: `your-openai-api-key-here`
- Click "Add Secret"

### 3. Install Dependencies
The `requirements.txt` file includes all necessary packages. Replit will auto-install them when you run the app, or you can manually run:

```bash
pip install -r requirements.txt
```

### 4. Run the Application
Click the green **Run** button at the top of the Replit IDE. The app will start on port 5000.

### 5. Access the App
- Click the "Open in a new tab" button that appears in the console
- Or navigate to the URL provided in the console output

## Local Development Setup

### Prerequisites
- Python 3.10 or higher
- pip package manager
- OpenAI API key

### Installation

1. **Clone or download this repository**

2. **Create a virtual environment** (recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**:
   
   Create a `.env` file in the root directory:
   ```
   OPENAI_API_KEY=your-openai-api-key-here
   ```

   Or export directly:
   ```bash
   export OPENAI_API_KEY=your-openai-api-key-here
   ```

5. **Run the application**:
   ```bash
   python app.py
   ```

6. **Open in browser**: Navigate to `http://localhost:5000`

## Usage Guide

### Generating Content

1. **Enter your video topic** in the main input field
2. **Select tone** from the dropdown (Engaging, Educational, Entertaining, etc.)
3. **Adjust target length** using the slider (3-30 minutes)
4. **Choose content type**:
   - Both Long & Short (default)
   - Long Form Only
   - Short Only
5. Click **Generate Content**

### Understanding Results

#### Long-Form Script Includes:
- **Hook** - Opening line to grab attention (0-30s)
- **Sections** - Structured content with timestamps, B-roll, and script
- **Engagement Prompt** - Question to encourage comments
- **CTA** - Call-to-action for subscriptions
- **Title Ideas** - 5 optimized title options (<60 chars)
- **Description** - SEO-optimized video description (~150 words)
- **Tags** - 10 relevant keywords
- **Thumbnail Text** - 3 punchy phrases for thumbnails

#### YouTube Short Script Includes:
- **Hook (0-3s)** - Immediate attention grabber
- **Problem (3-8s)** - Quick problem statement
- **Solution (8-25s)** - Core value delivery
- **Proof (25-35s)** - Social proof or demonstration
- **CTA (35-45s)** - Call-to-action
- **Loop Back** - Ending that connects to the hook
- **Text Overlays** - On-screen text suggestions
- **Audio Vibe** - Music/sound recommendations
- **Hashtags** - 5 relevant hashtags

### Exporting Projects

- Click **Export as TXT** for a formatted text document
- Click **Export as JSON** for raw data (useful for automation)

### Project History

- Click the **History** button in the header to view past projects
- Click any project to reload its content
- Last 20 projects are stored per user

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Serve main UI |
| POST | `/generate` | Generate content from topic |
| GET | `/history` | Get last 20 saved projects |
| POST | `/export/{db_key}` | Export project (TXT/JSON) |
| GET | `/project/{db_key}` | Get specific project data |

### POST /generate Request Body

```json
{
  "topic": "How to Start a Podcast",
  "tone": "educational",
  "length_minutes": 10,
  "content_type": "both"
}
```

### Rate Limiting

- **Limit**: 3 requests per minute per session
- **Error Response**: HTTP 429 with error message
- **Reset**: Automatic after 60 seconds

## Database Schema

Projects are stored in Replit DB with the following structure:

**Key Format**: `project:{user_id}:{timestamp}`

**Value (JSON)**:
```json
{
  "topic": "string",
  "tone": "string",
  "length_minutes": number,
  "long_script": { /* full script object */ },
  "short_script": { /* short script object */ },
  "shot_list": [ /* array of shots */ ],
  "created_at": "ISO8601 timestamp",
  "db_key": "project:{user_id}:{timestamp}"
}
```

## Configuration

### OpenAI Model Settings
- **Model**: `gpt-4o-mini`
- **Temperature**: `0.7` (balanced creativity/consistency)
- **Max Tokens**: `1500` per request
- **Retry Logic**: Up to 3 attempts on parse errors

### Customization

To modify AI prompts, edit the constants in `app.py`:
- `LONG_SCRIPT_PROMPT` - Template for long-form content
- `SHORT_SCRIPT_PROMPT` - Template for short-form content

## Troubleshooting

### Common Issues

**"OPENAI_API_KEY not found"**
- Ensure the secret is set in Replit Secrets or `.env` file
- Restart the application after adding the key

**"Rate limit exceeded"**
- Wait 60 seconds before generating more content
- This prevents API abuse and manages costs

**"Failed to generate content"**
- Check your OpenAI API key has sufficient credits
- Verify internet connectivity
- Check the Replit console for detailed error messages

**JSON parsing errors**
- The app automatically retries up to 3 times
- If persistent, try regenerating with a simpler topic

## Cost Estimation

Using GPT-4o-mini (as of 2024):
- **Input**: ~$0.15 / 1M tokens
- **Output**: ~$0.60 / 1M tokens
- **Average generation**: ~2000-3000 tokens
- **Estimated cost per generation**: $0.001 - $0.002

## Security Notes

- No external authentication required (local DB only)
- User identification based on IP address
- All data stored in Replit's encrypted database
- API calls use HTTPS
- Input sanitization prevents XSS attacks

## Contributing

This is a starter template. Feel free to enhance with:
- User authentication system
- Custom prompt templates
- Additional export formats (PDF, DOCX)
- Team collaboration features
- Analytics dashboard
- Integration with YouTube API

## License

MIT License - Free to use and modify

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review Replit documentation for deployment issues
3. Check OpenAI status for API-related problems

---

**Built with ❤️ using Flask, Tailwind CSS, and OpenAI**
