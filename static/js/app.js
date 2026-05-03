/**
 * TubeForge AI - Frontend JavaScript
 * Handles form submission, API calls, UI updates, and export functionality
 */

// Global state to store current project data
let currentProject = null;

// ============================================================================
// DOM ELEMENTS
// ============================================================================

const generateForm = document.getElementById('generate-form');
const generateBtn = document.getElementById('generate-btn');
const loadingSection = document.getElementById('loading-section');
const resultsSection = document.getElementById('results-section');
const longFormContainer = document.getElementById('long-form-container');
const shortFormContainer = document.getElementById('short-form-container');
const shotListContainer = document.getElementById('shot-list-container');
const lengthSlider = document.getElementById('length_minutes');
const lengthValue = document.getElementById('length-value');
const historySidebar = document.getElementById('history-sidebar');
const toggleHistoryBtn = document.getElementById('toggle-history');
const toastContainer = document.getElementById('toast-container');

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Update length slider value display
    lengthSlider.addEventListener('input', (e) => {
        lengthValue.textContent = e.target.value;
    });

    // Toggle history sidebar
    toggleHistoryBtn.addEventListener('click', () => {
        historySidebar.classList.toggle('hidden');
    });

    // Form submission handler
    generateForm.addEventListener('submit', handleGenerate);

    // Load history on page load
    loadHistory();
});

// ============================================================================
// TOAST NOTIFICATIONS
// ============================================================================

/**
 * Show a toast notification
 * @param {string} message - Message to display
 * @param {string} type - Type: 'success', 'error', 'info'
 */
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `px-4 py-3 rounded-lg shadow-lg transform transition-all duration-300 translate-x-full ${
        type === 'success' ? 'bg-green-600' :
        type === 'error' ? 'bg-red-600' :
        'bg-blue-600'
    } text-white`;
    
    toast.innerHTML = `
        <div class="flex items-center space-x-2">
            <span>${message}</span>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.remove('translate-x-full'), 10);
    
    // Remove after delay
    setTimeout(() => {
        toast.classList.add('translate-x-full', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ============================================================================
// FORM HANDLING
// ============================================================================

/**
 * Handle form submission and content generation
 * @param {Event} e - Submit event
 */
async function handleGenerate(e) {
    e.preventDefault();
    
    // Get form values
    const topic = document.getElementById('topic').value.trim();
    const tone = document.getElementById('tone').value;
    const lengthMinutes = parseInt(document.getElementById('length_minutes').value);
    const contentType = document.querySelector('input[name="content_type"]:checked').value;
    
    if (!topic) {
        showToast('Please enter a topic', 'error');
        return;
    }
    
    // Disable button and show loading
    generateBtn.disabled = true;
    generateBtn.innerHTML = `
        <svg class="animate-spin w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Generating...
    `;
    
    // Hide previous results and show loading
    resultsSection.classList.add('hidden');
    loadingSection.classList.remove('hidden');
    
    try {
        // Make API call
        const response = await fetch('/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                topic,
                tone,
                length_minutes: lengthMinutes,
                content_type: contentType
            })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Failed to generate content');
        }
        
        // Store current project
        currentProject = data;
        
        // Display results
        displayResults(data);
        
        showToast('Content generated successfully!', 'success');
        
        // Reload history
        loadHistory();
        
    } catch (error) {
        console.error('Generation error:', error);
        showToast(error.message, 'error');
    } finally {
        // Re-enable button and hide loading
        generateBtn.disabled = false;
        generateBtn.innerHTML = `
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
            <span>Generate Content</span>
        `;
        loadingSection.classList.add('hidden');
    }
}

// ============================================================================
// DISPLAY RESULTS
// ============================================================================

/**
 * Display generated content in the UI
 * @param {Object} data - Generated content data
 */
function displayResults(data) {
    resultsSection.classList.remove('hidden');
    
    // Display long-form script
    if (data.long_script && !data.long_script.error) {
        longFormContainer.classList.remove('hidden');
        renderLongFormScript(data.long_script);
    } else {
        longFormContainer.classList.add('hidden');
    }
    
    // Display short-form script
    if (data.short_script && !data.short_script.error) {
        shortFormContainer.classList.remove('hidden');
        renderShortFormScript(data.short_script);
    } else {
        shortFormContainer.classList.add('hidden');
    }
    
    // Display shot list
    if (data.shot_list && data.shot_list.length > 0) {
        shotListContainer.classList.remove('hidden');
        renderShotList(data.shot_list);
    } else {
        shotListContainer.classList.add('hidden');
    }
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Render long-form script content
 * @param {Object} script - Long-form script data
 */
function renderLongFormScript(script) {
    const container = document.getElementById('long-form-content');
    
    let html = '';
    
    // Hook
    html += `
        <div class="bg-gray-700 rounded-lg p-4">
            <h4 class="font-semibold text-accent mb-2">🎣 Hook (0-30s)</h4>
            <p class="text-gray-300">${escapeHtml(script.hook)}</p>
        </div>
    `;
    
    // Sections
    if (script.sections && script.sections.length > 0) {
        html += '<div class="space-y-3">';
        script.sections.forEach((section, index) => {
            html += `
                <div class="bg-gray-700 rounded-lg p-4">
                    <div class="flex items-center justify-between mb-2">
                        <h4 class="font-semibold text-accent">Section ${index + 1}: ${escapeHtml(section.title)}</h4>
                        <span class="text-xs bg-gray-600 px-2 py-1 rounded">${escapeHtml(section.timestamp)}</span>
                    </div>
                    <p class="text-sm text-gray-400 mb-2"><strong>B-Roll:</strong> ${escapeHtml(section.b_roll)}</p>
                    <p class="text-gray-300 whitespace-pre-wrap">${escapeHtml(section.script)}</p>
                </div>
            `;
        });
        html += '</div>';
    }
    
    // Engagement & CTA
    html += `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-gray-700 rounded-lg p-4">
                <h4 class="font-semibold text-accent mb-2">💬 Engagement Prompt</h4>
                <p class="text-gray-300">${escapeHtml(script.engagement_prompt)}</p>
            </div>
            <div class="bg-gray-700 rounded-lg p-4">
                <h4 class="font-semibold text-accent mb-2">📢 Call to Action</h4>
                <p class="text-gray-300">${escapeHtml(script.cta)}</p>
            </div>
        </div>
    `;
    
    // Title ideas
    if (script.title_ideas && script.title_ideas.length > 0) {
        html += `
            <div class="bg-gray-700 rounded-lg p-4">
                <h4 class="font-semibold text-accent mb-2">💡 Title Ideas</h4>
                <ul class="list-disc list-inside space-y-1">
                    ${script.title_ideas.map(title => `<li class="text-gray-300">${escapeHtml(title)}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    
    // Thumbnail text
    if (script.thumbnail_text && script.thumbnail_text.length > 0) {
        html += `
            <div class="bg-gray-700 rounded-lg p-4">
                <h4 class="font-semibold text-accent mb-2">🖼️ Thumbnail Text</h4>
                <div class="flex flex-wrap gap-2">
                    ${script.thumbnail_text.map(text => `<span class="bg-primary text-white px-3 py-1 rounded-full text-sm">${escapeHtml(text)}</span>`).join('')}
                </div>
            </div>
        `;
    }
    
    // Description
    if (script.description) {
        html += `
            <div class="bg-gray-700 rounded-lg p-4">
                <h4 class="font-semibold text-accent mb-2">📝 Description</h4>
                <p class="text-gray-300 whitespace-pre-wrap">${escapeHtml(script.description)}</p>
            </div>
        `;
    }
    
    // Tags
    if (script.tags && script.tags.length > 0) {
        html += `
            <div class="bg-gray-700 rounded-lg p-4">
                <h4 class="font-semibold text-accent mb-2">🏷️ Tags</h4>
                <div class="flex flex-wrap gap-2">
                    ${script.tags.map(tag => `<span class="bg-gray-600 text-gray-300 px-2 py-1 rounded text-sm">#${escapeHtml(tag)}</span>`).join('')}
                </div>
            </div>
        `;
    }
    
    container.innerHTML = html;
}

/**
 * Render short-form script content
 * @param {Object} script - Short-form script data
 */
function renderShortFormScript(script) {
    const container = document.getElementById('short-form-content');
    
    const sections = [
        { key: 'hook_0_3s', label: '🎣 Hook (0-3s)', color: 'text-red-400' },
        { key: 'problem_3_8s', label: '❗ Problem (3-8s)', color: 'text-orange-400' },
        { key: 'solution_8_25s', label: '💡 Solution (8-25s)', color: 'text-green-400' },
        { key: 'proof_25_35s', label: '✅ Proof (25-35s)', color: 'text-blue-400' },
        { key: 'cta_35_45s', label: '📢 CTA (35-45s)', color: 'text-purple-400' },
        { key: 'loop_back', label: '🔄 Loop Back', color: 'text-pink-400' }
    ];
    
    let html = '<div class="space-y-3">';
    
    sections.forEach(section => {
        if (script[section.key]) {
            html += `
                <div class="bg-gray-700 rounded-lg p-4 border-l-4 border-primary">
                    <h4 class="font-semibold ${section.color} mb-1">${section.label}</h4>
                    <p class="text-gray-300">${escapeHtml(script[section.key])}</p>
                </div>
            `;
        }
    });
    
    html += '</div>';
    
    // Text overlays
    if (script.text_overlays && script.text_overlays.length > 0) {
        html += `
            <div class="bg-gray-700 rounded-lg p-4">
                <h4 class="font-semibold text-accent mb-2">📝 Text Overlays</h4>
                <div class="flex flex-wrap gap-2">
                    ${script.text_overlays.map(overlay => `<span class="bg-accent text-white px-3 py-1 rounded-full text-sm">${escapeHtml(overlay)}</span>`).join('')}
                </div>
            </div>
        `;
    }
    
    // Audio vibe
    if (script.audio_vibe) {
        html += `
            <div class="bg-gray-700 rounded-lg p-4">
                <h4 class="font-semibold text-accent mb-2">🎵 Audio Vibe</h4>
                <p class="text-gray-300">${escapeHtml(script.audio_vibe)}</p>
            </div>
        `;
    }
    
    // Hashtags
    if (script.hashtags && script.hashtags.length > 0) {
        html += `
            <div class="bg-gray-700 rounded-lg p-4">
                <h4 class="font-semibold text-accent mb-2"># Hashtags</h4>
                <p class="text-gray-300">${script.hashtags.map(tag => escapeHtml(tag)).join(' ')}</p>
            </div>
        `;
    }
    
    container.innerHTML = html;
}

/**
 * Render shot list
 * @param {Array} shots - Array of shot objects
 */
function renderShotList(shots) {
    const container = document.getElementById('shot-list-content');
    
    let html = '<div class="space-y-3">';
    
    shots.forEach((shot, index) => {
        html += `
            <div class="bg-gray-700 rounded-lg p-4 flex gap-4">
                <div class="flex-shrink-0 w-16 text-center">
                    <span class="block text-2xl font-bold text-primary">${escapeHtml(shot.time)}</span>
                    <span class="text-xs text-gray-400">Shot ${index + 1}</span>
                </div>
                <div class="flex-1">
                    <p class="text-sm text-gray-400 mb-1"><strong>Visual:</strong> ${escapeHtml(shot.visual)}</p>
                    <p class="text-gray-300"><strong>Voiceover:</strong> ${escapeHtml(shot.voiceover)}</p>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    container.innerHTML = html;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Escape HTML to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Copy content to clipboard
 * @param {string} elementId - ID of element to copy
 */
function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const text = element.innerText;
    
    navigator.clipboard.writeText(text).then(() => {
        showToast('Copied to clipboard!', 'success');
    }).catch(err => {
        console.error('Copy failed:', err);
        showToast('Failed to copy', 'error');
    });
}

// ============================================================================
// HISTORY MANAGEMENT
// ============================================================================

/**
 * Load and display project history
 */
async function loadHistory() {
    const historyList = document.getElementById('history-list');
    
    try {
        const response = await fetch('/history');
        const projects = await response.json();
        
        if (!response.ok) {
            throw new Error('Failed to load history');
        }
        
        if (projects.length === 0) {
            historyList.innerHTML = '<p class="text-gray-400 text-sm text-center py-4">No projects yet</p>';
            return;
        }
        
        let html = '';
        projects.forEach(project => {
            const date = new Date(project.created_at).toLocaleDateString();
            const icons = [];
            if (project.has_long) icons.push('📹');
            if (project.has_short) icons.push('📱');
            
            html += `
                <button onclick="loadProject('${project.db_key}')" class="w-full text-left p-3 rounded-lg hover:bg-gray-700 transition-colors">
                    <div class="flex items-center justify-between">
                        <div class="flex-1 min-w-0">
                            <p class="text-sm font-medium truncate">${escapeHtml(project.topic)}</p>
                            <p class="text-xs text-gray-400">${date}</p>
                        </div>
                        <span class="text-lg ml-2">${icons.join('')}</span>
                    </div>
                </button>
            `;
        });
        
        historyList.innerHTML = html;
        
    } catch (error) {
        console.error('History load error:', error);
        historyList.innerHTML = '<p class="text-red-400 text-sm text-center py-4">Failed to load history</p>';
    }
}

/**
 * Load a specific project from history
 * @param {string} dbKey - Database key for the project
 */
async function loadProject(dbKey) {
    try {
        const response = await fetch(`/project/${encodeURIComponent(dbKey)}`);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error('Failed to load project');
        }
        
        currentProject = data;
        displayResults(data);
        showToast('Project loaded', 'success');
        
        // Close sidebar on mobile
        if (window.innerWidth < 1024) {
            historySidebar.classList.add('hidden');
        }
        
    } catch (error) {
        console.error('Project load error:', error);
        showToast('Failed to load project', 'error');
    }
}

// ============================================================================
// EXPORT FUNCTIONALITY
// ============================================================================

/**
 * Export current project
 * @param {string} format - Export format: 'txt' or 'json'
 */
async function exportProject(format) {
    if (!currentProject || !currentProject.db_key) {
        showToast('No project to export', 'error');
        return;
    }
    
    try {
        const response = await fetch(`/export/${encodeURIComponent(currentProject.db_key)}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ format })
        });
        
        if (!response.ok) {
            throw new Error('Export failed');
        }
        
        const data = await response.json();
        
        if (format === 'json') {
            // Download JSON file
            downloadFile(JSON.stringify(data, null, 2), data.filename || 'project.json', 'application/json');
        } else {
            // Download TXT file
            downloadFile(data.content, data.filename || 'project.txt', 'text/plain');
        }
        
        showToast(`Exported as ${format.toUpperCase()}`, 'success');
        
    } catch (error) {
        console.error('Export error:', error);
        showToast('Export failed', 'error');
    }
}

/**
 * Trigger file download
 * @param {string} content - File content
 * @param {string} filename - Filename
 * @param {string} mimeType - MIME type
 */
function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
