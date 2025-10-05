// Simple content script without ES6 imports
console.log('CarbonLens: Simple content script loaded!');

// Add a visible test element to see if script is running
const testElement = document.createElement('div');
testElement.id = 'carbonlens-test';
testElement.style.cssText = `
  position: fixed;
  top: 10px;
  left: 10px;
  background: #43A047;
  color: white;
  padding: 8px 12px;
  border-radius: 4px;
  font-family: Arial, sans-serif;
  font-size: 12px;
  z-index: 999999;
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
`;
testElement.textContent = 'CarbonLens: Script Loaded!';
document.body.appendChild(testElement);

// Remove test element after 3 seconds
setTimeout(() => {
  const element = document.getElementById('carbonlens-test');
  if (element) element.remove();
}, 3000);

// Simple product detection for Amazon
function detectAmazonProduct() {
  console.log('CarbonLens: Detecting Amazon product...');
  
  const titleSelectors = [
    '#productTitle',
    'h1.a-size-large',
    '[data-automation-id="product-title"]',
    'h1[data-testid="product-title"]'
  ];
  
  let title = null;
  for (const selector of titleSelectors) {
    const element = document.querySelector(selector);
    if (element && element.textContent) {
      title = element.textContent.trim();
      break;
    }
  }
  
  console.log('CarbonLens: Found title:', title);
  
  if (title) {
    // Create a simple sustainability badge
    createSustainabilityBadge(title);
  }
}

async function createSustainabilityBadge(productTitle: string) {
  console.log('CarbonLens: Creating badge for:', productTitle);
  
  // Remove existing badge
  const existingBadge = document.getElementById('carbonlens-sustainability-badge');
  if (existingBadge) {
    existingBadge.remove();
  }
  
  // Show loading badge first
  const loadingBadge = createLoadingBadge();
  document.body.appendChild(loadingBadge);
  
  try {
    // Get real sustainability data from Gemini API
    const sustainabilityData = await getSustainabilityData(productTitle);
    console.log('CarbonLens: Got sustainability data:', sustainabilityData);
    
    // Remove loading badge
    loadingBadge.remove();
    
    // Create real badge with dynamic data
    const badge = createDynamicBadge(productTitle, sustainabilityData);
    document.body.appendChild(badge);
    
    // Animate in
    badge.style.transform = 'translateX(100%)';
    badge.style.transition = 'transform 0.3s ease-out';
    setTimeout(() => {
      badge.style.transform = 'translateX(0)';
    }, 100);
    
  } catch (error) {
    console.error('CarbonLens: Error getting sustainability data:', error);
    loadingBadge.remove();
    
    // Show error badge with fallback data
    const errorBadge = createErrorBadge(productTitle);
    document.body.appendChild(errorBadge);
  }
}

function createLoadingBadge() {
  const badge = document.createElement('div');
  badge.id = 'carbonlens-sustainability-badge';
  badge.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    border: 2px solid #43A047;
    border-radius: 8px;
    padding: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 10000;
    font-family: Arial, sans-serif;
    max-width: 300px;
  `;
  
  badge.innerHTML = `
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
      <div style="font-size: 20px;">🌱</div>
      <div>
        <div style="font-weight: bold; color: #43A047;">CarbonLens</div>
        <div style="font-size: 12px; color: #666;">Analyzing sustainability...</div>
      </div>
    </div>
    <div style="text-align: center; padding: 20px;">
      <div style="display: inline-block; width: 20px; height: 20px; border: 2px solid #43A047; border-radius: 50%; border-top-color: transparent; animation: spin 1s linear infinite;"></div>
      <div style="margin-top: 8px; font-size: 12px; color: #666;">Using AI to analyze...</div>
    </div>
    <style>
      @keyframes spin { to { transform: rotate(360deg); } }
    </style>
  `;
  
  return badge;
}

function createDynamicBadge(productTitle: string, data: any) {
  const badge = document.createElement('div');
  badge.id = 'carbonlens-sustainability-badge';
  
  const scoreColor = data.sustainabilityScore >= 80 ? '#43A047' : data.sustainabilityScore >= 60 ? '#FDD835' : '#E53935';
  const scoreLabel = data.sustainabilityScore >= 80 ? 'Excellent' : data.sustainabilityScore >= 60 ? 'Good' : data.sustainabilityScore >= 40 ? 'Fair' : 'Poor';
  
  badge.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    border: 2px solid ${scoreColor};
    border-radius: 8px;
    padding: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 10000;
    font-family: Arial, sans-serif;
    max-width: 300px;
    cursor: pointer;
  `;
  
  badge.innerHTML = `
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
      <div style="font-size: 20px;">${data.sustainabilityScore >= 80 ? '🌱' : data.sustainabilityScore >= 60 ? '🌿' : data.sustainabilityScore >= 40 ? '🍃' : '🍂'}</div>
      <div>
        <div style="font-weight: bold; color: ${scoreColor};">CarbonLens</div>
        <div style="font-size: 12px; color: #666;">AI-Powered Analysis</div>
      </div>
    </div>
    <div style="background: #f0f8ff; padding: 8px; border-radius: 4px; margin-bottom: 8px;">
      <div style="font-size: 14px; font-weight: bold; color: #2196F3;">🌱 Carbon Footprint</div>
      <div style="font-size: 18px; font-weight: bold; color: #2196F3;">${data.carbonFootprint} kg CO₂</div>
    </div>
    <div style="background: #f0f8ff; padding: 8px; border-radius: 4px; margin-bottom: 8px;">
      <div style="font-size: 14px; font-weight: bold; color: #2196F3;">💧 Water Usage</div>
      <div style="font-size: 18px; font-weight: bold; color: #2196F3;">${data.waterUsage} L</div>
    </div>
    <div style="text-align: center; margin-top: 8px;">
      <div style="background: ${scoreColor}; color: white; padding: 6px 12px; border-radius: 4px; font-size: 12px; font-weight: bold;">
        ${scoreLabel}: ${data.sustainabilityScore}/100
      </div>
    </div>
    ${data.sustainabilityScore < 60 ? `
      <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 8px; border-radius: 4px; margin-top: 8px;">
        <div style="font-size: 12px; font-weight: bold; color: #856404;">⚠️ Consider alternatives</div>
      </div>
    ` : ''}
  `;
  
  // Add click handler for detailed view
  badge.addEventListener('click', () => {
    showDetailedView(productTitle, data);
  });
  
  return badge;
}

function createErrorBadge(productTitle: string) {
  const badge = document.createElement('div');
  badge.id = 'carbonlens-sustainability-badge';
  badge.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    border: 2px solid #E53935;
    border-radius: 8px;
    padding: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 10000;
    font-family: Arial, sans-serif;
    max-width: 300px;
    cursor: pointer;
  `;
  
  badge.innerHTML = `
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
      <div style="font-size: 20px;">⚠️</div>
      <div>
        <div style="font-weight: bold; color: #E53935;">CarbonLens</div>
        <div style="font-size: 12px; color: #666;">Analysis Error</div>
      </div>
    </div>
    <div style="text-align: center; padding: 8px;">
      <div style="font-size: 12px; color: #666;">Unable to analyze this product</div>
      <div style="font-size: 10px; color: #999; margin-top: 4px;">Check your API key</div>
    </div>
  `;
  
  return badge;
}

async function getSustainabilityData(productTitle: string) {
  const API_KEY = 'AIzaSyATcsrnFvvKYLDdTLjcaY6tbnbBNYT81WY'; // Your API key
  const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
  
  console.log('CarbonLens: Making API request to Gemini...');
  console.log('CarbonLens: API Key (first 10 chars):', API_KEY.substring(0, 10) + '...');
  
  const prompt = `
Analyze the environmental impact of this product and return a JSON response with the following structure:
{
  "carbonFootprint": number (kg CO2 equivalent),
  "waterUsage": number (liters),
  "sustainabilityScore": number (0-100, where 100 is most sustainable),
  "ecoTips": ["tip1", "tip2", "tip3"],
  "alternatives": ["alternative1", "alternative2"]
}

Product: ${productTitle}

Consider factors like:
- Manufacturing process and materials
- Transportation distance
- Packaging materials
- Product lifecycle
- Category-specific environmental impacts

Return only valid JSON, no additional text.
  `;
  
  const response = await fetch(`${API_URL}?key=${API_KEY}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{
        parts: [{
          text: prompt
        }]
      }],
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      }
    })
  });
  
  console.log('CarbonLens: API Response status:', response.status);
  console.log('CarbonLens: API Response headers:', response.headers);
  
  if (!response.ok) {
    const errorText = await response.text();
    console.error('CarbonLens: API Error Response:', errorText);
    throw new Error(`API request failed: ${response.status} - ${errorText}`);
  }
  
  const data = await response.json();
  const responseText = data.candidates[0].content.parts[0].text;
  
  // Parse JSON response
  const jsonMatch = responseText.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('No JSON found in response');
  }
  
  const parsed = JSON.parse(jsonMatch[0]);
  
  return {
    carbonFootprint: parsed.carbonFootprint || 0,
    waterUsage: parsed.waterUsage || 0,
    sustainabilityScore: parsed.sustainabilityScore || 50,
    ecoTips: parsed.ecoTips || [],
    alternatives: parsed.alternatives || []
  };
}

function showDetailedView(productTitle: string, data: any) {
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.5);
    z-index: 20000;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: Arial, sans-serif;
  `;
  
  modal.innerHTML = `
    <div style="background: white; border-radius: 12px; padding: 24px; max-width: 500px; max-height: 80vh; overflow-y: auto; box-shadow: 0 8px 32px rgba(0,0,0,0.3);">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2 style="margin: 0; color: #43A047;">🌱 CarbonLens Analysis</h2>
        <button id="close-modal" style="background: none; border: none; font-size: 24px; cursor: pointer;">×</button>
      </div>
      
      <div style="margin-bottom: 16px;">
        <h3 style="margin: 0 0 8px 0; color: #333;">Product: ${productTitle}</h3>
      </div>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px;">
        <div style="background: #f0f8ff; padding: 16px; border-radius: 8px; text-align: center;">
          <div style="font-size: 24px; font-weight: bold; color: #2196F3;">${data.carbonFootprint} kg</div>
          <div style="font-size: 14px; color: #666;">CO₂ Emissions</div>
        </div>
        <div style="background: #f0f8ff; padding: 16px; border-radius: 8px; text-align: center;">
          <div style="font-size: 24px; font-weight: bold; color: #2196F3;">${data.waterUsage} L</div>
          <div style="font-size: 14px; color: #666;">Water Usage</div>
        </div>
      </div>
      
      <div style="background: #f8f9fa; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
        <h4 style="margin: 0 0 12px 0; color: #333;">💡 Eco Tips</h4>
        <ul style="margin: 0; padding-left: 20px; color: #555;">
          ${data.ecoTips.map(tip => `<li style="margin-bottom: 4px;">${tip}</li>`).join('')}
        </ul>
      </div>
      
      ${data.alternatives && data.alternatives.length > 0 ? `
        <div style="background: #e8f5e8; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
          <h4 style="margin: 0 0 12px 0; color: #333;">🔄 Better Alternatives</h4>
          <ul style="margin: 0; padding-left: 20px; color: #555;">
            ${data.alternatives.map(alt => `<li style="margin-bottom: 4px;">${alt}</li>`).join('')}
          </ul>
        </div>
      ` : ''}
      
      <div style="display: flex; gap: 12px; margin-top: 20px;">
        <button id="avoid-product" style="flex: 1; padding: 12px; background: #E53935; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold;">
          🚫 Avoid This Product
        </button>
        <button id="still-buy" style="flex: 1; padding: 12px; background: #43A047; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold;">
          ✅ Still Buy
        </button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Close modal handlers
  document.getElementById('close-modal')?.addEventListener('click', () => modal.remove());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });
  
  // Action handlers
  document.getElementById('avoid-product')?.addEventListener('click', () => {
    recordUserChoice('avoided', data);
    modal.remove();
    showSuccessMessage('Great choice! You avoided ' + data.carbonFootprint + ' kg CO₂ emissions!');
  });
  
  document.getElementById('still-buy')?.addEventListener('click', () => {
    recordUserChoice('purchased', data);
    modal.remove();
    showSuccessMessage('Purchase recorded. Consider eco-friendly alternatives next time!');
  });
}

function recordUserChoice(choice: string, data: any) {
  console.log('CarbonLens: User choice recorded:', choice);
  
  // Store in Chrome storage
  chrome.storage.local.get(['carbonlens_user_data'], (result) => {
    const userData = result.carbonlens_user_data || {
      totalEmissionsSaved: 0,
      totalWaterSaved: 0,
      ecoChoices: 0,
      productsAnalyzed: 0
    };
    
    if (choice === 'avoided') {
      userData.totalEmissionsSaved += data.carbonFootprint;
      userData.totalWaterSaved += data.waterUsage;
      userData.ecoChoices += 1;
    }
    
    userData.productsAnalyzed += 1;
    
    chrome.storage.local.set({ carbonlens_user_data: userData });
  });
}

function showSuccessMessage(message: string) {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: #43A047;
    color: white;
    padding: 12px 24px;
    border-radius: 6px;
    font-family: Arial, sans-serif;
    font-weight: bold;
    z-index: 30000;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Wait for page to load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    console.log('CarbonLens: DOM loaded, starting detection...');
    setTimeout(detectAmazonProduct, 2000);
  });
} else {
  console.log('CarbonLens: Page already loaded, starting detection...');
  setTimeout(detectAmazonProduct, 2000);
}

// Also listen for navigation changes
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    console.log('CarbonLens: Navigation detected, re-detecting...');
    setTimeout(detectAmazonProduct, 1000);
  }
}).observe(document, { subtree: true, childList: true });
