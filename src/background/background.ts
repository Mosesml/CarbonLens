// Background script for CarbonLens
// Handles extension lifecycle and communication

chrome.runtime.onInstalled.addListener((details) => {
  console.log('CarbonLens installed:', details);
  
  // Initialize default settings
  chrome.storage.local.set({
    carbonlens_settings: {
      showBadges: true,
      autoAnalyze: true,
      theme: 'light',
      apiKey: null
    }
  });
});

// Handle messages from content scripts and popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Background received message:', request);
  
  switch (request.action) {
    case 'GET_USER_DATA':
      handleGetUserData(sendResponse);
      return true; // Keep message channel open for async response
      
    case 'UPDATE_USER_DATA':
      handleUpdateUserData(request.data, sendResponse);
      return true;
      
    case 'GET_RECENT_ANALYSES':
      handleGetRecentAnalyses(request.limit, sendResponse);
      return true;
      
    case 'SAVE_ANALYSIS':
      handleSaveAnalysis(request.analysis, sendResponse);
      return true;
      
    case 'RECORD_ECO_CHOICE':
      handleRecordEcoChoice(request.emissionsSaved, request.waterSaved, sendResponse);
      return true;
      
    default:
      sendResponse({ success: false, error: 'Unknown action' });
  }
});

async function handleGetUserData(sendResponse: (response: any) => void) {
  try {
    const result = await chrome.storage.local.get('carbonlens_user_data');
    const defaultData = {
      totalEmissionsSaved: 0,
      totalWaterSaved: 0,
      productsAnalyzed: 0,
      weeklyEmissions: new Array(7).fill(0),
      ecoChoices: 0,
      joinDate: new Date().toISOString()
    };
    
    sendResponse({ 
      success: true, 
      data: result.carbonlens_user_data || defaultData 
    });
  } catch (error) {
    sendResponse({ success: false, error: error.message });
  }
}

async function handleUpdateUserData(data: any, sendResponse: (response: any) => void) {
  try {
    const currentData = await chrome.storage.local.get('carbonlens_user_data');
    const newData = { ...currentData.carbonlens_user_data, ...data };
    await chrome.storage.local.set({ carbonlens_user_data: newData });
    sendResponse({ success: true });
  } catch (error) {
    sendResponse({ success: false, error: error.message });
  }
}

async function handleGetRecentAnalyses(limit: number, sendResponse: (response: any) => void) {
  try {
    const result = await chrome.storage.local.get('carbonlens_product_analyses');
    const analyses = result.carbonlens_product_analyses || [];
    const recentAnalyses = analyses.slice(-limit).reverse();
    sendResponse({ success: true, data: recentAnalyses });
  } catch (error) {
    sendResponse({ success: false, error: error.message });
  }
}

async function handleSaveAnalysis(analysis: any, sendResponse: (response: any) => void) {
  try {
    const result = await chrome.storage.local.get('carbonlens_product_analyses');
    const analyses = result.carbonlens_product_analyses || [];
    
    // Remove any existing analysis for the same product URL
    const filteredAnalyses = analyses.filter(a => a.productInfo.url !== analysis.productInfo.url);
    filteredAnalyses.push(analysis);
    
    // Keep only the last 100 analyses
    const recentAnalyses = filteredAnalyses.slice(-100);
    
    await chrome.storage.local.set({ carbonlens_product_analyses: recentAnalyses });
    sendResponse({ success: true });
  } catch (error) {
    sendResponse({ success: false, error: error.message });
  }
}

async function handleRecordEcoChoice(emissionsSaved: number, waterSaved: number, sendResponse: (response: any) => void) {
  try {
    const result = await chrome.storage.local.get('carbonlens_user_data');
    const userData = result.carbonlens_user_data || {
      totalEmissionsSaved: 0,
      totalWaterSaved: 0,
      productsAnalyzed: 0,
      weeklyEmissions: new Array(7).fill(0),
      ecoChoices: 0,
      joinDate: new Date().toISOString()
    };
    
    const today = new Date().getDay(); // 0 = Sunday, 6 = Saturday
    const newWeeklyEmissions = [...userData.weeklyEmissions];
    newWeeklyEmissions[today] += emissionsSaved;
    
    const updatedData = {
      ...userData,
      totalEmissionsSaved: userData.totalEmissionsSaved + emissionsSaved,
      totalWaterSaved: userData.totalWaterSaved + waterSaved,
      ecoChoices: userData.ecoChoices + 1,
      weeklyEmissions: newWeeklyEmissions
    };
    
    await chrome.storage.local.set({ carbonlens_user_data: updatedData });
    sendResponse({ success: true });
  } catch (error) {
    sendResponse({ success: false, error: error.message });
  }
}

// Handle tab updates to inject content script on supported sites
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    const supportedSites = [
      'amazon.com',
      'walmart.com',
      'etsy.com'
    ];
    
    const isSupported = supportedSites.some(site => tab.url.includes(site));
    
    if (isSupported) {
      // Content script will be automatically injected based on manifest
      console.log('CarbonLens: Detected supported site:', tab.url);
    }
  }
});

// Periodic cleanup of old data (run once per day)
chrome.alarms.create('daily-cleanup', { 
  delayInMinutes: 1, 
  periodInMinutes: 1440 // 24 hours
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'daily-cleanup') {
    cleanupOldData();
  }
});

async function cleanupOldData() {
  try {
    const result = await chrome.storage.local.get('carbonlens_product_analyses');
    const analyses = result.carbonlens_product_analyses || [];
    
    // Keep only analyses from the last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const recentAnalyses = analyses.filter(analysis => 
      new Date(analysis.timestamp) > thirtyDaysAgo
    );
    
    if (recentAnalyses.length !== analyses.length) {
      await chrome.storage.local.set({ carbonlens_product_analyses: recentAnalyses });
      console.log('CarbonLens: Cleaned up old data');
    }
  } catch (error) {
    console.error('CarbonLens: Error during cleanup:', error);
  }
}
