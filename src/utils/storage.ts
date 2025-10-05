export interface UserData {
  totalEmissionsSaved: number;
  totalWaterSaved: number;
  productsAnalyzed: number;
  weeklyEmissions: number[];
  ecoChoices: number;
  joinDate: string;
}

export interface ProductAnalysis {
  id: string;
  productInfo: {
    title: string;
    brand: string;
    category: string;
    url: string;
  };
  sustainabilityData: {
    carbonFootprint: number;
    waterUsage: number;
    sustainabilityScore: number;
    ecoTips: string[];
    alternatives?: string[];
  };
  timestamp: string;
  userChoice: 'purchased' | 'avoided' | 'analyzed';
}

export class StorageManager {
  private static readonly KEYS = {
    USER_DATA: 'carbonlens_user_data',
    PRODUCT_ANALYSES: 'carbonlens_product_analyses',
    SETTINGS: 'carbonlens_settings'
  };

  static async getUserData(): Promise<UserData> {
    const result = await chrome.storage.local.get(this.KEYS.USER_DATA);
    const defaultData: UserData = {
      totalEmissionsSaved: 0,
      totalWaterSaved: 0,
      productsAnalyzed: 0,
      weeklyEmissions: new Array(7).fill(0),
      ecoChoices: 0,
      joinDate: new Date().toISOString()
    };
    
    return result[this.KEYS.USER_DATA] || defaultData;
  }

  static async updateUserData(updates: Partial<UserData>): Promise<void> {
    const currentData = await this.getUserData();
    const newData = { ...currentData, ...updates };
    await chrome.storage.local.set({ [this.KEYS.USER_DATA]: newData });
  }

  static async saveProductAnalysis(analysis: ProductAnalysis): Promise<void> {
    const result = await chrome.storage.local.get(this.KEYS.PRODUCT_ANALYSES);
    const analyses: ProductAnalysis[] = result[this.KEYS.PRODUCT_ANALYSES] || [];
    
    // Remove any existing analysis for the same product URL
    const filteredAnalyses = analyses.filter(a => a.productInfo.url !== analysis.productInfo.url);
    filteredAnalyses.push(analysis);
    
    // Keep only the last 100 analyses
    const recentAnalyses = filteredAnalyses.slice(-100);
    
    await chrome.storage.local.set({ [this.KEYS.PRODUCT_ANALYSES]: recentAnalyses });
  }

  static async getProductAnalyses(): Promise<ProductAnalysis[]> {
    const result = await chrome.storage.local.get(this.KEYS.PRODUCT_ANALYSES);
    return result[this.KEYS.PRODUCT_ANALYSES] || [];
  }

  static async getRecentAnalyses(limit: number = 10): Promise<ProductAnalysis[]> {
    const analyses = await this.getProductAnalyses();
    return analyses.slice(-limit).reverse();
  }

  static async recordEcoChoice(emissionsSaved: number, waterSaved: number): Promise<void> {
    const userData = await this.getUserData();
    const today = new Date().getDay(); // 0 = Sunday, 6 = Saturday
    
    const newWeeklyEmissions = [...userData.weeklyEmissions];
    newWeeklyEmissions[today] += emissionsSaved;
    
    await this.updateUserData({
      totalEmissionsSaved: userData.totalEmissionsSaved + emissionsSaved,
      totalWaterSaved: userData.totalWaterSaved + waterSaved,
      ecoChoices: userData.ecoChoices + 1,
      weeklyEmissions: newWeeklyEmissions
    });
  }

  static async getSettings(): Promise<Record<string, any>> {
    const result = await chrome.storage.local.get(this.KEYS.SETTINGS);
    return result[this.KEYS.SETTINGS] || {
      showBadges: true,
      autoAnalyze: true,
      theme: 'light'
    };
  }

  static async updateSettings(settings: Record<string, any>): Promise<void> {
    await chrome.storage.local.set({ [this.KEYS.SETTINGS]: settings });
  }

  static async clearAllData(): Promise<void> {
    await chrome.storage.local.clear();
  }
}
