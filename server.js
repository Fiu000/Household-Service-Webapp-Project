const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Mock data (same as frontend for now)
const PROVIDERS = [
  {
    id: 'p1', name: 'Rafiq Ahmed', initials: 'RA', color: '#f5a623',
    categories: ['Plumbing', 'Pipe Fitting'],
    rating: 4.9, reviews: 127, jobs: 234, verified: true,
    available: true, location: 'Dhanmondi, Dhaka',
    bio: 'Senior plumber with 12+ years experience.',
    phone: '+880 1711-123456',
    services: [
      { id: 's1', title: 'Pipe Leak Repair', desc: 'Fixing all kinds of pipe leaks.' },
    ]
  },
  // Add more providers as needed
];

const KEYWORD_MAP = {
  plumb: ['p1'], pipe: ['p1'], leak: ['p1'], tap: ['p1'], water: ['p1'],
  faucet: ['p1'], drain: ['p1'], toilet: ['p1'],
  electric: ['p2'], wire: ['p2'], power: ['p2'], switch: ['p2'],
  light: ['p2'], fan: ['p2'], socket: ['p2'], breaker: ['p2'],
  // ... add more
};

const CATEGORY_MAP = {
  'Plumbing': ['plumb', 'pipe', 'leak', 'tap', 'water', 'faucet', 'drain', 'toilet'],
  'Electrical': ['electric', 'wire', 'power', 'switch', 'light', 'fan', 'socket', 'breaker'],
  'Cleaning': ['clean', 'dust', 'dirty', 'stain', 'carpet', 'sofa', 'mop'],
  'Carpentry': ['carpenter', 'wood', 'furniture', 'door', 'window', 'shelf', 'wardrobe'],
  'AC & HVAC': ['ac', 'air', 'cool', 'hvac', 'conditioner', 'heat', 'cold'],
  'Painting': ['paint', 'wall', 'color', 'brush'],
  'Pest Control': ['pest', 'cockroach', 'rat', 'mosquito', 'termite', 'insect'],
  'Appliance Repair': ['washing', 'machine', 'fridge', 'refrigerator', 'microwave', 'oven', 'appliance']
};

// AI Analysis function
function analyzeProblem(problem) {
  const words = problem.toLowerCase().split(/\s+/);
  let category = '';
  let keywords = [];
  let urgency = 'medium';
  let summary = '';
  let tips = '';

  // Find category
  for (const [cat, kws] of Object.entries(CATEGORY_MAP)) {
    if (kws.some(kw => words.some(w => w.includes(kw)))) {
      category = cat;
      break;
    }
  }

  // Extract keywords
  keywords = words.filter(w => {
    for (const kws of Object.values(CATEGORY_MAP)) {
      if (kws.some(kw => w.includes(kw))) return true;
    }
    return false;
  }).slice(0, 5);

  // Determine urgency
  const urgentWords = ['emergency', 'urgent', 'broken', 'not working', 'flood', 'fire', 'danger'];
  const lowWords = ['minor', 'small', 'slow', 'gradual'];
  if (words.some(w => urgentWords.some(u => w.includes(u)))) urgency = 'high';
  else if (words.some(w => lowWords.some(l => w.includes(l)))) urgency = 'low';

  // Generate summary
  summary = category ? `This appears to be a ${category.toLowerCase()} issue that needs professional attention.` : 'We\'ve analyzed your problem and found relevant service providers.';

  // Tips
  const tipMap = {
    'Plumbing': 'Turn off the main water valve if there\'s a leak to prevent further damage.',
    'Electrical': 'Avoid touching exposed wires and turn off the power at the breaker.',
    'Cleaning': 'Clear the area of valuables before the cleaning team arrives.',
    'Carpentry': 'Take photos of the damaged area for reference.',
    'AC & HVAC': 'Check if the AC filter needs cleaning before professional service.',
    'Painting': 'Remove furniture from the area to be painted.',
    'Pest Control': 'Seal food containers and clean up crumbs to reduce pest attraction.',
    'Appliance Repair': 'Unplug the appliance and check for visible damage.'
  };
  tips = tipMap[category] || 'Prepare the area and gather any relevant documentation.';

  return { summary, category, urgency, keywords, tips };
}

// API Routes

// POST /analyze-problem
app.post('/analyze-problem', async (req, res) => {
  const { problem } = req.body;
  if (!problem) {
    return res.status(400).json({ error: 'Problem description is required' });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY || ''}`
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{
          role: "user",
          content: `You are an AI assistant for a home services platform called FixIt.
A user described this home problem: "${problem}"

Respond with a JSON object (no markdown, no backticks, just raw JSON):
{
  "summary": "1-2 sentence friendly analysis of the problem",
  "category": "main service category needed (e.g. Plumbing, Electrical, Cleaning, Carpentry, AC & HVAC, Painting, Pest Control, Appliance Repair)",
  "urgency": "low|medium|high",
  "keywords": ["keyword1","keyword2","keyword3"],
  "tips": "One brief tip for the user before the provider arrives"
}`
        }],
        max_tokens: 300,
        temperature: 0.3
      })
    });
    const data = await response.json();
    const raw = data.choices[0].message.content.replace(/```json|```/g, '').trim();
    const result = JSON.parse(raw);
    res.json(result);
  } catch (error) {
    // Fallback to rule-based
    const result = analyzeProblem(problem);
    res.json(result);
  }
});

// GET /providers
app.get('/providers', (req, res) => {
  const { category, limit = 10 } = req.query;
  let filtered = PROVIDERS;

  if (category) {
    filtered = PROVIDERS.filter(p =>
      p.categories.some(c => c.toLowerCase().includes(category.toLowerCase()))
    );
  }

  // Sort by rating and availability
  filtered.sort((a, b) => {
    if (a.available !== b.available) return a.available ? -1 : 1;
    return b.rating - a.rating;
  });

  res.json(filtered.slice(0, parseInt(limit)));
});

// POST /booking
app.post('/booking', (req, res) => {
  const { userId, providerId, problem, date, time, address } = req.body;

  if (!userId || !providerId || !problem || !address) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const booking = {
    id: 'b' + Date.now(),
    userId,
    providerId,
    problem,
    date,
    time,
    address,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  // In a real app, save to database
  console.log('New booking:', booking);

  res.json({ success: true, booking });
});

// POST /message
app.post('/message', (req, res) => {
  const { conversationId, sender, text } = req.body;

  if (!conversationId || !sender || !text) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const message = {
    id: 'm' + Date.now(),
    conversationId,
    sender,
    text,
    timestamp: new Date().toISOString()
  };

  // In a real app, save to database
  console.log('New message:', message);

  res.json({ success: true, message });
});

// Start server
app.listen(PORT, () => {
  console.log(`FixIt API server running on port ${PORT}`);
});