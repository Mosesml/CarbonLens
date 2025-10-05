import React, { useState } from 'react';
import { Leaf, Droplets, Zap, Info, X } from 'lucide-react';
import { ProductInfo } from '../../utils/productDetector';
import { SustainabilityData } from '../../utils/geminiApi';

interface SustainabilityBadgeProps {
  product: ProductInfo;
  sustainabilityData: SustainabilityData;
  onBadgeClick: () => void;
  onEcoChoice: (choice: 'purchased' | 'avoided') => void;
}

export class SustainabilityBadge {
  private product: ProductInfo;
  private sustainabilityData: SustainabilityData;
  private onBadgeClick: () => void;
  private onEcoChoice: (choice: 'purchased' | 'avoided') => void;
  private isExpanded = false;

  constructor(
    product: ProductInfo,
    sustainabilityData: SustainabilityData,
    onBadgeClick: () => void,
    onEcoChoice: (choice: 'purchased' | 'avoided') => void
  ) {
    this.product = product;
    this.sustainabilityData = sustainabilityData;
    this.onBadgeClick = onBadgeClick;
    this.onEcoChoice = onEcoChoice;
  }

  render(): HTMLElement {
    const container = document.createElement('div');
    container.className = 'carbonlens-badge';
    container.style.cssText = `
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      border: 1px solid #e0e0e0;
      overflow: hidden;
      max-width: 320px;
      font-family: 'Inter', sans-serif;
      transition: all 0.3s ease;
    `;

    // Badge header
    const header = this.createHeader();
    container.appendChild(header);

    // Expanded content
    const expandedContent = this.createExpandedContent();
    container.appendChild(expandedContent);

    return container;
  }

  private createHeader(): HTMLElement {
    const header = document.createElement('div');
    header.className = 'carbonlens-badge-header';
    header.style.cssText = `
      padding: 12px 16px;
      background: linear-gradient(135deg, #43A047 0%, #66BB6A 100%);
      color: white;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
    `;

    const score = this.sustainabilityData.sustainabilityScore;
    const scoreColor = this.getScoreColor(score);
    const scoreIcon = this.getScoreIcon(score);

    header.innerHTML = `
      <div style="display: flex; align-items: center; gap: 8px;">
        <div style="font-size: 20px;">${scoreIcon}</div>
        <div>
          <div style="font-weight: 600; font-size: 14px;">CarbonLens</div>
          <div style="font-size: 12px; opacity: 0.9;">Sustainability Score: ${score}/100</div>
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 8px;">
        <div style="
          background: ${scoreColor};
          color: white;
          padding: 4px 8px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        ">${this.getScoreLabel(score)}</div>
        <div style="cursor: pointer; padding: 4px;" class="expand-toggle">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 10l5 5 5-5z"/>
          </svg>
        </div>
      </div>
    `;

    // Add click handler
    header.addEventListener('click', () => {
      this.isExpanded = !this.isExpanded;
      this.updateExpandedContent();
    });

    return header;
  }

  private createExpandedContent(): HTMLElement {
    const content = document.createElement('div');
    content.className = 'carbonlens-badge-content';
    content.style.cssText = `
      padding: 16px;
      display: none;
      background: white;
    `;

    // Carbon footprint
    const carbonSection = document.createElement('div');
    carbonSection.style.cssText = `
      margin-bottom: 16px;
      padding: 12px;
      background: #f8f9fa;
      border-radius: 8px;
      border-left: 4px solid #43A047;
    `;
    carbonSection.innerHTML = `
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
        <div style="color: #43A047;">🌱</div>
        <div style="font-weight: 600; color: #333;">Carbon Footprint</div>
      </div>
      <div style="font-size: 24px; font-weight: 700; color: #43A047;">
        ${this.sustainabilityData.carbonFootprint.toFixed(1)} kg CO₂
      </div>
      <div style="font-size: 12px; color: #666; margin-top: 4px;">
        Equivalent to ${this.getCarbonComparison(this.sustainabilityData.carbonFootprint)}
      </div>
    `;

    // Water usage
    const waterSection = document.createElement('div');
    waterSection.style.cssText = `
      margin-bottom: 16px;
      padding: 12px;
      background: #f0f8ff;
      border-radius: 8px;
      border-left: 4px solid #2196F3;
    `;
    waterSection.innerHTML = `
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
        <div style="color: #2196F3;">💧</div>
        <div style="font-weight: 600; color: #333;">Water Usage</div>
      </div>
      <div style="font-size: 24px; font-weight: 700; color: #2196F3;">
        ${this.sustainabilityData.waterUsage.toFixed(0)} L
      </div>
      <div style="font-size: 12px; color: #666; margin-top: 4px;">
        ${this.getWaterComparison(this.sustainabilityData.waterUsage)}
      </div>
    `;

    // Eco tips
    const tipsSection = document.createElement('div');
    tipsSection.style.cssText = `
      margin-bottom: 16px;
    `;
    tipsSection.innerHTML = `
      <div style="font-weight: 600; color: #333; margin-bottom: 8px;">
        💡 Eco Tips
      </div>
      <ul style="margin: 0; padding-left: 16px; font-size: 14px; color: #555;">
        ${this.sustainabilityData.ecoTips.map(tip => `<li style="margin-bottom: 4px;">${tip}</li>`).join('')}
      </ul>
    `;

    // Alternatives
    if (this.sustainabilityData.alternatives && this.sustainabilityData.alternatives.length > 0) {
      const alternativesSection = document.createElement('div');
      alternativesSection.style.cssText = `
        margin-bottom: 16px;
      `;
      alternativesSection.innerHTML = `
        <div style="font-weight: 600; color: #333; margin-bottom: 8px;">
          🔄 Better Alternatives
        </div>
        <div style="font-size: 14px; color: #555;">
          ${this.sustainabilityData.alternatives.map(alt => `<div style="margin-bottom: 4px;">• ${alt}</div>`).join('')}
        </div>
      `;
      content.appendChild(alternativesSection);
    }

    // Action buttons
    const actionSection = document.createElement('div');
    actionSection.style.cssText = `
      display: flex;
      gap: 8px;
      margin-top: 16px;
    `;
    actionSection.innerHTML = `
      <button class="eco-choice-btn" data-choice="avoided" style="
        flex: 1;
        padding: 8px 12px;
        background: #E53935;
        color: white;
        border: none;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.2s;
      ">Avoid This</button>
      <button class="eco-choice-btn" data-choice="purchased" style="
        flex: 1;
        padding: 8px 12px;
        background: #43A047;
        color: white;
        border: none;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.2s;
      ">Still Buy</button>
    `;

    // Add event listeners for buttons
    actionSection.querySelectorAll('.eco-choice-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const choice = (e.target as HTMLElement).getAttribute('data-choice') as 'purchased' | 'avoided';
        this.onEcoChoice(choice);
        this.hideBadge();
      });
    });

    content.appendChild(carbonSection);
    content.appendChild(waterSection);
    content.appendChild(tipsSection);
    content.appendChild(actionSection);

    return content;
  }

  private updateExpandedContent() {
    const content = document.querySelector('.carbonlens-badge-content') as HTMLElement;
    if (content) {
      content.style.display = this.isExpanded ? 'block' : 'none';
    }
  }

  private hideBadge() {
    const badge = document.querySelector('.carbonlens-badge') as HTMLElement;
    if (badge) {
      badge.style.transform = 'translateX(100%)';
      badge.style.opacity = '0';
      setTimeout(() => badge.remove(), 300);
    }
  }

  private getScoreColor(score: number): string {
    if (score >= 80) return '#43A047';
    if (score >= 60) return '#FDD835';
    return '#E53935';
  }

  private getScoreLabel(score: number): string {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Poor';
  }

  private getScoreIcon(score: number): string {
    if (score >= 80) return '🌱';
    if (score >= 60) return '🌿';
    if (score >= 40) return '🍃';
    return '🍂';
  }

  private getCarbonComparison(kg: number): string {
    if (kg < 1) return 'a short car ride';
    if (kg < 5) return 'a few hours of electricity';
    if (kg < 10) return 'a day of driving';
    return 'a week of electricity';
  }

  private getWaterComparison(liters: number): string {
    if (liters < 100) return 'a few showers';
    if (liters < 500) return 'a day of household use';
    if (liters < 1000) return 'a week of household use';
    return 'a month of household use';
  }
}
