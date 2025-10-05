# CarbonLens Demo Guide 🌱

## Quick Start

1. **Build the Extension**

   ```bash
   npm install
   npm run build
   ```

2. **Set API Key** (Important!)

   - Open `src/utils/geminiApi.ts`
   - Replace `YOUR_GEMINI_API_KEY` with your actual Gemini API key
   - Get your key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Rebuild: `npm run build`

3. **Load in Chrome**
   - Open Chrome → `chrome://extensions/`
   - Enable "Developer mode" (top right)
   - Click "Load unpacked"
   - Select the `dist` folder

## Demo Flow

### 1. Product Detection

- Navigate to any Amazon product page
- Wait 2-3 seconds for CarbonLens to analyze
- Look for the floating badge in the top-right corner

### 2. Sustainability Analysis

- Click the badge to expand details
- View carbon footprint, water usage, and sustainability score
- Read AI-generated eco tips and alternatives

### 3. User Interaction

- Click "Avoid This" or "Still Buy" buttons
- Your choice is recorded for impact tracking

### 4. Dashboard

- Click the CarbonLens extension icon in Chrome toolbar
- View your cumulative environmental impact
- See charts showing weekly emissions saved
- Browse recent product analyses

## Demo Script

> "CarbonLens makes sustainable shopping effortless. Let me show you how it works..."

1. **Navigate to Amazon** → "I'll go to a product page to demonstrate"

2. **Show Badge** → "CarbonLens automatically detects the product and displays this sustainability badge"

3. **Expand Details** → "Clicking reveals detailed analysis - carbon footprint, water usage, and AI-generated tips"

4. **Make Choice** → "Users can choose to avoid high-impact products or proceed with purchase"

5. **Dashboard** → "The dashboard tracks your cumulative environmental impact with beautiful charts"

6. **Impact** → "This shows how small choices add up to significant environmental savings"

## Key Features to Highlight

- ✅ **Automatic Detection**: Works on Amazon, Walmart, Etsy
- ✅ **AI-Powered Analysis**: Real-time sustainability scoring
- ✅ **Visual Design**: Clean, eco-tech aesthetic
- ✅ **User Tracking**: Personal impact dashboard
- ✅ **Actionable Insights**: Tips and alternatives

## Troubleshooting

### Badge Not Appearing

- Check browser console for errors
- Verify API key is set correctly
- Ensure you're on a supported site
- Try refreshing the page

### API Errors

- Verify Gemini API key is valid
- Check API quota limits
- Ensure network connectivity

### Build Issues

- Run `npm install` first
- Check Node.js version (16+)
- Clear `dist` folder and rebuild

## Success Metrics

- 🎯 **80%+ Detection Rate**: Accurately identifies products
- 🎯 **<2 Second Analysis**: Fast AI processing
- 🎯 **Non-Disruptive UI**: Enhances without cluttering
- 🎯 **Clear Value**: Immediate understanding of impact

## Demo Tips

1. **Prepare Test Products**: Have a few Amazon URLs ready
2. **Show Variety**: Try different product categories
3. **Highlight AI**: Emphasize the Gemini API integration
4. **Tell the Story**: Focus on environmental impact
5. **End Strong**: "Making sustainability visible, one click at a time"

---

**Ready to demo? Let's make sustainable shopping effortless! 🌱**
