"""
TubeForge AI - YouTube Content Generator
Flask backend with OpenAI integration and Replit DB storage
"""

import os
import json
import time
from datetime import datetime
from flask import Flask, render_template, request, jsonify, send_file
from openai import OpenAI
from replit import db

# Initialize Flask app
app = Flask(__name__)

# Initialize OpenAI client
api_key = os.getenv("OPENAI_API_KEY")
if not api_key:
    print("WARNING: OPENAI_API_KEY not found in environment variables")
    print("Set it using: export OPENAI_API_KEY='your-key-here'")
    # Create a mock client for development (will fail on actual API calls)
    client = None
else:
    client = OpenAI(api_key=api_key)

# Rate limiting tracking (in-memory for session-based limiting)
rate_limit_tracker = {}

# ============================================================================
# AI PROMPT TEMPLATES
# ============================================================================

LONG_SCRIPT_PROMPT = """
Generate a YouTube script for topic: "{topic}"
Tone: {tone} | Target length: {length_minutes} min
Output JSON format only (no markdown, no extra text):
{{
  "hook": "0-30s opening line",
  "sections": [{{"title": "str", "script": "str", "b_roll": "str", "timestamp": "M:SS"}}],
  "engagement_prompt": "comment question",
  "cta": "subscribe + next video tease",
  "title_ideas": ["5 options <60 chars"],
  "description": "SEO optimized, 150 words",
  "tags": ["10 keywords"],
  "thumbnail_text": ["3 punchy phrases"]
}}
"""

SHORT_SCRIPT_PROMPT = """
Convert this long video topic into a viral YouTube Short (45 sec max).
Topic: {topic} | Tone: {tone}
Output JSON format only (no markdown, no extra text):
{{
  "hook_0_3s": "str",
  "problem_3_8s": "str",
  "solution_8_25s": "str",
  "proof_25_35s": "str",
  "cta_35_45s": "str",
  "loop_back": "str that connects end to hook",
  "text_overlays": ["every 3-5s, max 5 words each"],
  "audio_vibe": "trending style suggestion",
  "hashtags": ["5 relevant"]
}}
"""

# ============================================================================
# HELPER FUNCTIONS
# ============================================================================

def check_rate_limit(session_id):
    """
    Check if the session has exceeded rate limit (3 requests per minute).
    Returns True if allowed, False if rate limited.
    """
    current_time = time.time()
    if session_id not in rate_limit_tracker:
        rate_limit_tracker[session_id] = []
    
    # Clean old entries (older than 60 seconds)
    rate_limit_tracker[session_id] = [
        t for t in rate_limit_tracker[session_id] 
        if current_time - t < 60
    ]
    
    # Check if limit exceeded
    if len(rate_limit_tracker[session_id]) >= 3:
        return False
    
    # Add current request
    rate_limit_tracker[session_id].append(current_time)
    return True

def call_openai_with_retry(prompt, max_retries=3):
    """
    Call OpenAI API with retry logic for JSON parsing errors.
    Returns parsed JSON or None on failure.
    """
    if client is None:
        print("ERROR: OpenAI client not initialized. Set OPENAI_API_KEY environment variable.")
        return None
    
    for attempt in range(max_retries):
        try:
            response = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": "You are a YouTube content expert. Output ONLY valid JSON, no markdown formatting."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7,
                max_tokens=1500
            )
            
            # Extract and clean response
            content = response.choices[0].message.content.strip()
            
            # Remove markdown code blocks if present
            if content.startswith("```json"):
                content = content[7:]
            if content.startswith("```"):
                content = content[3:]
            if content.endswith("```"):
                content = content[:-3]
            
            content = content.strip()
            
            # Parse JSON
            result = json.loads(content)
            return result
            
        except json.JSONDecodeError as e:
            print(f"JSON parse error on attempt {attempt + 1}: {e}")
            if attempt == max_retries - 1:
                return None
            time.sleep(1)  # Wait before retry
        except Exception as e:
            print(f"OpenAI API error on attempt {attempt + 1}: {e}")
            if attempt == max_retries - 1:
                return None
            time.sleep(1)
    
    return None

def generate_shot_list(long_script_data):
    """
    Generate a shot list from the long script sections.
    Returns a list of shot objects with time, visual, and voiceover.
    """
    shot_list = []
    
    if not long_script_data or "sections" not in long_script_data:
        return shot_list
    
    for section in long_script_data.get("sections", []):
        shot_list.append({
            "time": section.get("timestamp", "0:00"),
            "visual": section.get("b_roll", "B-roll footage"),
            "voiceover": section.get("script", "")[:100] + "..." if len(section.get("script", "")) > 100 else section.get("script", "")
        })
    
    return shot_list

def get_user_id():
    """
    Get or create a simple user ID based on session.
    In production, this would use proper authentication.
    """
    return request.remote_addr or "default_user"

# ============================================================================
# ROUTES
# ============================================================================

@app.route('/')
def index():
    """Serve the main UI page."""
    return render_template('index.html')

@app.route('/generate', methods=['POST'])
def generate():
    """
    Generate YouTube content from topic input.
    Accepts: topic, tone, length_minutes, content_type (long/short/both)
    Returns: Generated content as JSON
    """
    data = request.get_json()
    
    if not data:
        return jsonify({"error": "No data provided"}), 400
    
    topic = data.get('topic', '').strip()
    tone = data.get('tone', 'engaging')
    length_minutes = data.get('length_minutes', 10)
    content_type = data.get('content_type', 'both')  # 'long', 'short', or 'both'
    
    # Validate input
    if not topic:
        return jsonify({"error": "Topic is required"}), 400
    
    # Check rate limit
    session_id = get_user_id()
    if not check_rate_limit(session_id):
        return jsonify({"error": "Rate limit exceeded. Please wait 60 seconds before generating more content."}), 429
    
    result = {
        "topic": topic,
        "tone": tone,
        "length_minutes": length_minutes,
        "created_at": datetime.utcnow().isoformat() + "Z"
    }
    
    # Generate long-form content
    if content_type in ['long', 'both']:
        long_prompt = LONG_SCRIPT_PROMPT.format(
            topic=topic,
            tone=tone,
            length_minutes=length_minutes
        )
        
        long_data = call_openai_with_retry(long_prompt)
        
        if long_data:
            result["long_script"] = long_data
            result["shot_list"] = generate_shot_list(long_data)
        else:
            result["long_script"] = {"error": "Failed to generate long script"}
            result["shot_list"] = []
    
    # Generate short-form content
    if content_type in ['short', 'both']:
        short_prompt = SHORT_SCRIPT_PROMPT.format(
            topic=topic,
            tone=tone
        )
        
        short_data = call_openai_with_retry(short_prompt)
        
        if short_data:
            result["short_script"] = short_data
        else:
            result["short_script"] = {"error": "Failed to generate short script"}
    
    # Save to Replit DB
    try:
        user_id = get_user_id()
        timestamp = datetime.utcnow().strftime("%Y%m%d%H%M%S")
        db_key = f"project:{user_id}:{timestamp}"
        db[db_key] = json.dumps(result)
        result["db_key"] = db_key
    except Exception as e:
        print(f"Database save error: {e}")
        result["db_key"] = None
    
    return jsonify(result)

@app.route('/history', methods=['GET'])
def history():
    """
    Get last 20 saved projects for the current user.
    Returns: List of project summaries
    """
    user_id = get_user_id()
    prefix = f"project:{user_id}:"
    
    projects = []
    
    try:
        # Get all keys for this user
        user_keys = [key for key in db.keys() if key.startswith(prefix)]
        
        # Sort by timestamp (newest first) and take last 20
        user_keys.sort(reverse=True)
        recent_keys = user_keys[:20]
        
        for key in recent_keys:
            try:
                data = json.loads(db[key])
                projects.append({
                    "db_key": key,
                    "topic": data.get("topic", "Unknown"),
                    "created_at": data.get("created_at", ""),
                    "has_long": "long_script" in data,
                    "has_short": "short_script" in data
                })
            except Exception as e:
                print(f"Error loading project {key}: {e}")
                continue
                
    except Exception as e:
        print(f"Database read error: {e}")
        return jsonify({"error": str(e)}), 500
    
    return jsonify(projects)

@app.route('/export/<db_key>', methods=['POST'])
def export(db_key):
    """
    Export a project as TXT or JSON file.
    Expects: format (txt/json) in request body
    Returns: File download
    """
    data = request.get_json()
    export_format = data.get('format', 'txt')
    
    try:
        project_data = json.loads(db[db_key])
    except KeyError:
        return jsonify({"error": "Project not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
    if export_format == 'json':
        # Return JSON file
        filename = f"tubeforge_{project_data.get('topic', 'project')[:30]}.json"
        return jsonify(project_data), 200, {
            'Content-Disposition': f'attachment; filename={filename}',
            'Content-Type': 'application/json'
        }
    
    else:  # txt format
        # Format as readable text
        lines = []
        lines.append(f"TubeForge AI - YouTube Content Plan")
        lines.append(f"Topic: {project_data.get('topic', 'N/A')}")
        lines.append(f"Tone: {project_data.get('tone', 'N/A')}")
        lines.append(f"Generated: {project_data.get('created_at', 'N/A')}")
        lines.append("=" * 60)
        lines.append("")
        
        # Long script section
        if "long_script" in project_data:
            long_data = project_data["long_script"]
            lines.append("📹 LONG-FORM SCRIPT")
            lines.append("-" * 40)
            lines.append(f"Hook: {long_data.get('hook', 'N/A')}")
            lines.append("")
            
            for i, section in enumerate(long_data.get("sections", []), 1):
                lines.append(f"Section {i}: {section.get('title', 'Untitled')}")
                lines.append(f"Timestamp: {section.get('timestamp', 'N/A')}")
                lines.append(f"B-Roll: {section.get('b_roll', 'N/A')}")
                lines.append(f"Script: {section.get('script', 'N/A')}")
                lines.append("")
            
            lines.append(f"Engagement Prompt: {long_data.get('engagement_prompt', 'N/A')}")
            lines.append(f"CTA: {long_data.get('cta', 'N/A')}")
            lines.append("")
            lines.append("Title Ideas:")
            for title in long_data.get("title_ideas", []):
                lines.append(f"  • {title}")
            lines.append("")
            lines.append(f"Description: {long_data.get('description', 'N/A')}")
            lines.append("")
            lines.append(f"Tags: {', '.join(long_data.get('tags', []))}")
            lines.append("")
            lines.append(f"Thumbnail Text: {', '.join(long_data.get('thumbnail_text', []))}")
            lines.append("")
            lines.append("=" * 60)
            lines.append("")
        
        # Short script section
        if "short_script" in project_data:
            short_data = project_data["short_script"]
            lines.append("📱 YOUTUBE SHORT")
            lines.append("-" * 40)
            lines.append(f"Hook (0-3s): {short_data.get('hook_0_3s', 'N/A')}")
            lines.append(f"Problem (3-8s): {short_data.get('problem_3_8s', 'N/A')}")
            lines.append(f"Solution (8-25s): {short_data.get('solution_8_25s', 'N/A')}")
            lines.append(f"Proof (25-35s): {short_data.get('proof_25_35s', 'N/A')}")
            lines.append(f"CTA (35-45s): {short_data.get('cta_35_45s', 'N/A')}")
            lines.append(f"Loop Back: {short_data.get('loop_back', 'N/A')}")
            lines.append("")
            lines.append("Text Overlays:")
            for overlay in short_data.get("text_overlays", []):
                lines.append(f"  • {overlay}")
            lines.append("")
            lines.append(f"Audio Vibe: {short_data.get('audio_vibe', 'N/A')}")
            lines.append(f"Hashtags: {' '.join(short_data.get('hashtags', []))}")
            lines.append("")
        
        # Shot list
        if "shot_list" in project_data:
            lines.append("=" * 60)
            lines.append("🎬 SHOT LIST")
            lines.append("-" * 40)
            for shot in project_data.get("shot_list", []):
                lines.append(f"[{shot.get('time', 'N/A')}] Visual: {shot.get('visual', 'N/A')}")
                lines.append(f"Voiceover: {shot.get('voiceover', 'N/A')}")
                lines.append("")
        
        content = "\n".join(lines)
        filename = f"tubeforge_{project_data.get('topic', 'project')[:30]}.txt"
        
        return jsonify({"content": content, "filename": filename}), 200, {
            'Content-Disposition': f'attachment; filename={filename}',
            'Content-Type': 'text/plain'
        }

@app.route('/project/<db_key>', methods=['GET'])
def get_project(db_key):
    """
    Get a specific project by its database key.
    Returns: Full project data
    """
    try:
        project_data = json.loads(db[db_key])
        return jsonify(project_data)
    except KeyError:
        return jsonify({"error": "Project not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ============================================================================
# MAIN ENTRY POINT
# ============================================================================

if __name__ == '__main__':
    # Run on all interfaces, port 5000
    # Debug mode disabled for production
    app.run(host="0.0.0.0", port=5000, debug=False)
