#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

console.log('🌱 Setting up CarbonLens...\n');

// Check if package.json exists
if (!fs.existsSync('package.json')) {
  console.error('❌ package.json not found. Please run this from the project root.');
  process.exit(1);
}

// Create necessary directories
const dirs = ['dist', 'assets'];
dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  }
});

// Check for API key
const geminiApiPath = 'src/utils/geminiApi.ts';
if (fs.existsSync(geminiApiPath)) {
  const content = fs.readFileSync(geminiApiPath, 'utf8');
  if (content.includes('YOUR_GEMINI_API_KEY')) {
    console.log('⚠️  Remember to set your Gemini API key in src/utils/geminiApi.ts');
  }
}

console.log('\n🚀 Setup complete! Next steps:');
console.log('1. npm install');
console.log('2. Set your Gemini API key in src/utils/geminiApi.ts');
console.log('3. npm run build');
console.log('4. Load the dist folder as an unpacked extension in Chrome');
console.log('\n🌱 Happy sustainable shopping!');
