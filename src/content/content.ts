import { ProductDetector, ProductInfo } from '../utils/productDetector';
import { GeminiApi, SustainabilityData } from '../utils/geminiApi';
import { StorageManager, ProductAnalysis } from '../utils/storage';
import { SustainabilityBadge } from './components/SustainabilityBadge';

class ContentScript {
  private badgeContainer: HTMLElement | null = null;
  private currentProduct: ProductInfo | null = null;
  private sustainabilityData: SustainabilityData | null = null;
  private isAnalyzing = false;

  constructor() {
    console.log('CarbonLens: Content script loaded!');
    console.log('CarbonLens: Extension ID:', chrome.runtime.id);
    this.init();
  }

  private async init() {
    // Wait for page to load
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.startDetection());
    } else {
      this.startDetection();
    }

    // Listen for navigation changes (SPA)
    this.observeNavigation();
  }

  private startDetection() {
    console.log('CarbonLens: Starting product detection...');
    console.log('CarbonLens: Current URL:', window.location.href);
    console.log('CarbonLens: Page ready state:', document.readyState);
    
    // Wait a bit for dynamic content to load
    setTimeout(() => {
      console.log('CarbonLens: Attempting product detection...');
      this.detectAndAnalyzeProduct();
    }, 2000);
  }

  private observeNavigation() {
    // Observe URL changes for SPAs
    let lastUrl = location.href;
    new MutationObserver(() => {
      const url = location.href;
      if (url !== lastUrl) {
        lastUrl = url;
        setTimeout(() => this.detectAndAnalyzeProduct(), 1000);
      }
    }).observe(document, { subtree: true, childList: true });
  }

  private async detectAndAnalyzeProduct() {
    if (this.isAnalyzing) return;

    console.log('CarbonLens: Detecting product...');
    const product = ProductDetector.detectProduct();
    console.log('CarbonLens: Product detected:', product);
    
    if (!product) {
      console.log('CarbonLens: No product detected, removing badge');
      this.removeBadge();
      return;
    }

    // Check if it's the same product
    if (this.currentProduct?.url === product.url) {
      return;
    }

    this.currentProduct = product;
    this.isAnalyzing = true;

    try {
      console.log('CarbonLens: Analyzing product:', product.title);
      
      // Check if we already have analysis for this product
      const existingAnalysis = await this.getExistingAnalysis(product.url);
      if (existingAnalysis) {
        this.sustainabilityData = existingAnalysis.sustainabilityData;
        this.displayBadge();
        this.isAnalyzing = false;
        return;
      }

      // Get sustainability estimate from Gemini API
      this.sustainabilityData = await GeminiApi.getSustainabilityEstimate({
        title: product.title,
        brand: product.brand,
        category: product.category
      });

      // Save the analysis
      await this.saveAnalysis(product, this.sustainabilityData);

      this.displayBadge();
    } catch (error) {
      console.error('CarbonLens: Error analyzing product:', error);
    } finally {
      this.isAnalyzing = false;
    }
  }

  private async getExistingAnalysis(url: string): Promise<ProductAnalysis | null> {
    const analyses = await StorageManager.getProductAnalyses();
    return analyses.find(analysis => analysis.productInfo.url === url) || null;
  }

  private async saveAnalysis(product: ProductInfo, sustainabilityData: SustainabilityData) {
    const analysis: ProductAnalysis = {
      id: `analysis_${Date.now()}`,
      productInfo: {
        title: product.title,
        brand: product.brand,
        category: product.category,
        url: product.url
      },
      sustainabilityData,
      timestamp: new Date().toISOString(),
      userChoice: 'analyzed'
    };

    await StorageManager.saveProductAnalysis(analysis);
    
    // Update user data
    const userData = await StorageManager.getUserData();
    await StorageManager.updateUserData({
      productsAnalyzed: userData.productsAnalyzed + 1
    });
  }

  private displayBadge() {
    if (!this.currentProduct || !this.sustainabilityData) return;

    this.removeBadge();

    // Create badge container
    this.badgeContainer = document.createElement('div');
    this.badgeContainer.id = 'carbonlens-badge-container';
    this.badgeContainer.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 10000;
      font-family: 'Inter', sans-serif;
    `;

    // Create the badge component
    const badge = new SustainabilityBadge(
      this.currentProduct,
      this.sustainabilityData,
      this.onBadgeClick.bind(this),
      this.onEcoChoice.bind(this)
    );

    this.badgeContainer.appendChild(badge.render());
    document.body.appendChild(this.badgeContainer);

    // Animate in
    setTimeout(() => {
      this.badgeContainer?.classList.add('animate-fade-in');
    }, 100);
  }

  private removeBadge() {
    if (this.badgeContainer) {
      this.badgeContainer.remove();
      this.badgeContainer = null;
    }
  }

  private onBadgeClick() {
    // Badge click handled by the SustainabilityBadge component
  }

  private async onEcoChoice(choice: 'purchased' | 'avoided') {
    if (!this.sustainabilityData) return;

    // Calculate savings based on choice
    const emissionsSaved = choice === 'avoided' ? this.sustainabilityData.carbonFootprint : 0;
    const waterSaved = choice === 'avoided' ? this.sustainabilityData.waterUsage : 0;

    if (emissionsSaved > 0 || waterSaved > 0) {
      await StorageManager.recordEcoChoice(emissionsSaved, waterSaved);
    }

    // Update the analysis with user choice
    if (this.currentProduct) {
      const analyses = await StorageManager.getProductAnalyses();
      const analysis = analyses.find(a => a.productInfo.url === this.currentProduct!.url);
      if (analysis) {
        analysis.userChoice = choice;
        await StorageManager.saveProductAnalysis(analysis);
      }
    }
  }
}

// Initialize the content script
console.log('CarbonLens: Initializing content script...');
console.log('CarbonLens: Current URL:', window.location.href);
console.log('CarbonLens: User agent:', navigator.userAgent);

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

new ContentScript();
