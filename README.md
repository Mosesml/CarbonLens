# CarbonLens 🌱

A Chrome extension that makes sustainable shopping effortless by adding AI-powered carbon footprint estimation directly to online shopping sites.

## Features

- **Real-time Product Analysis**: Automatically detects products on Amazon, Walmart, and Etsy
- **AI-Powered Sustainability Scoring**: Uses Gemini API to estimate carbon footprint, water usage, and sustainability scores
- **Visual Eco-Labels**: Clean, color-coded badges that appear beside products
- **Interactive Dashboard**: Track your environmental impact with charts and statistics
- **Eco Tips & Alternatives**: Get personalized suggestions for more sustainable choices

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **AI**: Google Gemini API
- **Storage**: Chrome Storage API

## Development Setup

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Set up Gemini API Key**

   - Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Replace `YOUR_GEMINI_API_KEY` in `src/utils/geminiApi.ts`

3. **Build the Extension**

   ```bash
   npm run build
   ```

4. **Load in Chrome**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `dist` folder

## Project Structure

```
src/
├── popup/           # Dashboard popup
├── content/         # Content script for product detection
├── background/      # Background service worker
├── components/      # Reusable UI components
├── utils/           # Utility functions
└── assets/          # Icons and images
```

## Key Components

### Product Detection

- **ProductDetector**: Parses DOM to extract product information
- Supports Amazon, Walmart, and Etsy with site-specific selectors
- Extracts title, brand, category, price, and image

### AI Integration

- **GeminiApi**: Interfaces with Google Gemini for sustainability analysis
- Returns structured data: carbon footprint, water usage, sustainability score
- Includes fallback estimates for offline scenarios

### Storage Management

- **StorageManager**: Handles Chrome Storage API operations
- Tracks user data, product analyses, and settings
- Implements data cleanup and optimization

### UI Components

- **SustainabilityBadge**: Floating overlay with product analysis
- **Dashboard**: React-based popup with charts and statistics
- Responsive design with eco-tech aesthetic

## Usage

1. **Install the extension** in Chrome
2. **Navigate to supported sites** (Amazon, Walmart, Etsy)
3. **View products** - CarbonLens automatically analyzes and displays badges
4. **Click badges** to see detailed sustainability information
5. **Track your impact** via the dashboard popup

## Design System

### Colors

- **Primary Green**: #43A047
- **Light Green**: #C8E6C9
- **Background Gray**: #F5F5F5
- **Accent Red**: #E53935
- **Highlight Yellow**: #FDD835

### Typography

- **Headings**: Poppins/Inter
- **Body**: Roboto
- **Smooth animations** and rounded corners

## API Integration

### Gemini API Setup

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Update `src/utils/geminiApi.ts` with your key
4. The API provides natural language reasoning for sustainability estimates

### Request Format

```typescript
{
  contents: [{
    parts: [{ text: prompt }]
  }],
  generationConfig: {
    temperature: 0.7,
    topK: 40,
    topP: 0.95,
    maxOutputTokens: 1024
  }
}
```

## Demo Flow

1. **Navigate to Amazon product page**
2. **See green/yellow/red badge** appear automatically
3. **Click badge** to view detailed analysis
4. **Make eco choice** (avoid/purchase)
5. **Open dashboard** to see cumulative impact
6. **View charts** showing weekly emissions saved

## Success Metrics

- ✅ 80%+ product detection accuracy
- ✅ <2 second analysis time
- ✅ Non-disruptive UI integration
- ✅ Clear value proposition in <5 seconds

## Future Enhancements

- Support for additional e-commerce sites
- Social leaderboards and sharing
- Auth0 integration for persistent profiles
- Advanced recommendation engine
- Carbon offset integration

## License

MIT License - see LICENSE file for details.

---

**CarbonLens** - Making sustainability visible, one click at a time 🌱
