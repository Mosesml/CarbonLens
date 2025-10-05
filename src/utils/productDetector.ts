export interface ProductInfo {
  title: string;
  brand: string;
  category: string;
  price?: string;
  imageUrl?: string;
  url: string;
}

export class ProductDetector {
  private static readonly SELECTORS = {
    amazon: {
      title: '#productTitle, h1.a-size-large',
      brand: '#bylineInfo, .a-brand',
      price: '.a-price-whole, .a-offscreen',
      image: '#landingImage, #imgTagWrapperId img',
      category: '#wayfinding-breadcrumbs_feature_div a'
    },
    walmart: {
      title: '[data-automation-id="product-title"]',
      brand: '.prod-brandName',
      price: '[itemprop="price"]',
      image: '[data-testid="hero-image-container"] img',
      category: '.breadcrumb a'
    },
    etsy: {
      title: 'h1[data-test-id="listing-page-title"]',
      brand: '.shop-name',
      price: '.currency-value',
      image: '.listing-page-image img',
      category: '.breadcrumb a'
    }
  };

  static detectProduct(): ProductInfo | null {
    const hostname = window.location.hostname;
    console.log('CarbonLens: Detecting product on hostname:', hostname);
    
    if (hostname.includes('amazon.com')) {
      console.log('CarbonLens: Detecting Amazon product...');
      return this.detectAmazonProduct();
    } else if (hostname.includes('walmart.com')) {
      console.log('CarbonLens: Detecting Walmart product...');
      return this.detectWalmartProduct();
    } else if (hostname.includes('etsy.com')) {
      console.log('CarbonLens: Detecting Etsy product...');
      return this.detectEtsyProduct();
    }
    
    console.log('CarbonLens: Unsupported site:', hostname);
    return null;
  }

  private static detectAmazonProduct(): ProductInfo | null {
    const selectors = this.SELECTORS.amazon;
    
    const title = this.getElementText(selectors.title);
    const brand = this.getElementText(selectors.brand);
    const price = this.getElementText(selectors.price);
    const imageUrl = this.getElementAttribute(selectors.image, 'src');
    const category = this.getElementText(selectors.category);
    
    console.log('CarbonLens: Amazon detection results:', {
      title,
      brand,
      price,
      imageUrl,
      category
    });
    
    if (!title) {
      console.log('CarbonLens: No title found, checking selectors...');
      console.log('CarbonLens: Title selectors:', selectors.title);
      console.log('CarbonLens: Available elements:', document.querySelectorAll('h1, [id*="title"], [class*="title"]'));
      return null;
    }
    
    return {
      title: title.trim(),
      brand: brand?.trim() || 'Unknown',
      category: category?.trim() || 'General',
      price,
      imageUrl,
      url: window.location.href
    };
  }

  private static detectWalmartProduct(): ProductInfo | null {
    const selectors = this.SELECTORS.walmart;
    
    const title = this.getElementText(selectors.title);
    const brand = this.getElementText(selectors.brand);
    const price = this.getElementText(selectors.price);
    const imageUrl = this.getElementAttribute(selectors.image, 'src');
    const category = this.getElementText(selectors.category);
    
    if (!title) return null;
    
    return {
      title: title.trim(),
      brand: brand?.trim() || 'Unknown',
      category: category?.trim() || 'General',
      price,
      imageUrl,
      url: window.location.href
    };
  }

  private static detectEtsyProduct(): ProductInfo | null {
    const selectors = this.SELECTORS.etsy;
    
    const title = this.getElementText(selectors.title);
    const brand = this.getElementText(selectors.brand);
    const price = this.getElementText(selectors.price);
    const imageUrl = this.getElementAttribute(selectors.image, 'src');
    const category = this.getElementText(selectors.category);
    
    if (!title) return null;
    
    return {
      title: title.trim(),
      brand: brand?.trim() || 'Unknown',
      category: category?.trim() || 'General',
      price,
      imageUrl,
      url: window.location.href
    };
  }

  private static getElementText(selector: string): string | null {
    const element = document.querySelector(selector);
    return element?.textContent || null;
  }

  private static getElementAttribute(selector: string, attribute: string): string | null {
    const element = document.querySelector(selector);
    return element?.getAttribute(attribute) || null;
  }
}
