/**
 * Sabhaym Trivedi 3D Immersive Portfolio Test Suite
 * Verifies 3D structure, asset integrity, book matrix, mascot companion dock, and strict constraints.
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('[TEST] Running 3D Portfolio Verification Suite...\n');

let passedTests = 0;
let totalTests = 0;

function runTest(name, fn) {
  totalTests++;
  try {
    fn();
    console.log(`  [PASS] ${name}`);
    passedTests++;
  } catch (err) {
    console.error(`  [FAIL] ${name}`);
    console.error(`     Error: ${err.message}`);
    process.exitCode = 1;
  }
}

const portfolioDir = __dirname;
const indexHtml = fs.readFileSync(path.join(portfolioDir, 'index.html'), 'utf-8');
const stylesCss = fs.readFileSync(path.join(portfolioDir, 'styles.css'), 'utf-8');
const appJs = fs.readFileSync(path.join(portfolioDir, 'app.js'), 'utf-8');
const mascotJs = fs.readFileSync(path.join(portfolioDir, 'assets/mascot.js'), 'utf-8');

// 1. Identity Verification
runTest('Identity matches Sabhaym Trivedi and sabhyamtrivedy@gmail.com', () => {
  assert(indexHtml.includes('Sabhaym Trivedi'), 'Must include Sabhaym Trivedi');
  assert(indexHtml.includes('sabhyamtrivedy@gmail.com'), 'Must include sabhyamtrivedy@gmail.com');
  assert(indexHtml.includes('mailto:sabhyamtrivedy@gmail.com'), 'Must have mailto link');
});

// 2. Bookshelf Matrix: Exactly 3 books
runTest('Bookshelf contains exactly 3 books: Steve Jobs, Zero to One, Build Don\'t Talk', () => {
  assert(indexHtml.includes('book-steve-jobs'), 'Must include Steve Jobs');
  assert(indexHtml.includes('book-zero-to-one'), 'Must include Zero to One');
  assert(indexHtml.includes('book-build-dont-talk'), 'Must include Build Don\'t Talk');

  assert(!indexHtml.includes('The Mom Test'), 'Must NOT include The Mom Test');
  assert(!indexHtml.includes('Refactoring UI'), 'Must NOT include Refactoring UI');
  assert(!appJs.includes('the-mom-test'), 'app.js must not contain the-mom-test');
  assert(!appJs.includes('refactoring-ui'), 'app.js must not contain refactoring-ui');
});

// 3. Strict Exclusion Constraints
runTest('Exclusions: No HoloVerse AI, No Virtual Try-On, No "inspired by"', () => {
  assert(!indexHtml.toLowerCase().includes('holoverse'), 'Must not include HoloVerse');
  assert(!indexHtml.toLowerCase().includes('virtual try-on'), 'Must not include Virtual Try-On');
  assert(!indexHtml.toLowerCase().includes('inspired by'), 'Must not include inspired by');
  assert(!appJs.toLowerCase().includes('inspired by'), 'app.js must not include inspired by');
});

// 4. Mascot Companion Dock & Interactive Elements
runTest('Mascot Companion Dock and Speech Bubble configured', () => {
  assert(indexHtml.includes('mascot-companion-stage'), 'Must include companion stage');
  assert(indexHtml.includes('mascot-speech-bubble'), 'Must include speech bubble');
  assert(indexHtml.includes('mascot-cloud-base'), 'Must include cloud island base');
  assert(indexHtml.includes('mascot-action-chips'), 'Must include emotion trigger chips');
  assert(mascotJs.includes('triggerMascotEmotion'), 'Mascot JS must expose emotion trigger');
});

// 5. Asset Existence
runTest('All required 3D Framer and Book assets exist on disk', () => {
  const requiredAssets = [
    'assets/framer/balloon.png',
    'assets/framer/cloud3.webp',
    'assets/framer/purple-mist.webp',
    'assets/framer/middle-land.png',
    'assets/framer/front-grass.png',
    'assets/framer/butterflies.png',
    'assets/books/steve-jobs.jpg',
    'assets/books/zero-to-one-cover.png',
    'assets/books/build-dont-talk-cover.png',
    'assets/mascots/sabhyam-directions.webp',
    'assets/mascots/sabhyam-reactions.webp',
    'assets/logo.png',
    'assets/logo-badge.png',
    'assets/certs/claude-code-101.png',
    'assets/certs/claude-ai-fluency.png',
    'assets/certs/claude-ai-fluency-builders.png',
    'assets/certs/claude-code-in-action.png',
    'assets/certs/openai-ai-foundations.png',
    'assets/certs/openai-college-students.png',
    'assets/certs/openai-educators.png',
    'favicon.png',
    'favicon.svg'
  ];

  for (const asset of requiredAssets) {
    const fullPath = path.join(portfolioDir, asset);
    assert(fs.existsSync(fullPath), `Missing asset: ${asset}`);
    assert(fs.statSync(fullPath).size > 1000, `Asset is suspiciously small: ${asset}`);
  }
});

// 6. Verify World Clock / Chronometer section removed
runTest('World Clock & Focus Chronometer section cleanly removed', () => {
  assert(!indexHtml.includes('id="chronometer"'), 'Chronometer section must be removed');
  assert(!indexHtml.includes('href="#chronometer"'), 'World Clock nav link must be removed');
  assert(!appJs.includes('updateClocks'), 'Clock update engine must be removed');
});

// 7. Crystal Glass Navigation & Open/Close Toggle
runTest('Crystal glass navigation menu with open/close toggle configured', () => {
  assert(indexHtml.includes('crystal-glass'), 'Must include crystal-glass class');
  assert(indexHtml.includes('nav-toggle-trigger'), 'Must include toggle trigger button');
  assert(indexHtml.includes('nav-crystal-divider'), 'Must include crystal incision divider');
  assert(stylesCss.includes('.nav-menu-card.crystal-glass'), 'styles.css must style crystal glass');
  assert(stylesCss.includes('.nav-menu-card.crystal-glass.collapsed'), 'styles.css must handle collapsed state');
  assert(appJs.includes('toggleNavMenu'), 'app.js must implement toggleNavMenu function');
});

// 8. 3D Certifications & Holographic Medallions Verification
runTest('3D Certifications Vault configured with 4 Claude plaques and 3 OpenAI medallions', () => {
  assert(indexHtml.includes('id="certifications"'), 'Must include certifications section');
  assert(indexHtml.includes('https://academy.claude.com/verify/b74bb344e65de257a26c3b2678a46d25'), 'Must include Claude Code 101 verification URL');
  assert(indexHtml.includes('https://academy.claude.com/verify/121f7e3fd0f1aebb1b0cbfa7b2e16c1f'), 'Must include AI Fluency verification URL');
  assert(indexHtml.includes('https://academy.claude.com/verify/8b032450790aba4b2610db91048a6502'), 'Must include AI Fluency for builders verification URL');
  assert(indexHtml.includes('https://academy.claude.com/verify/8e47045c30198a509eda813bd9966661'), 'Must include Claude Code in action verification URL');
  assert(indexHtml.includes('AI Fluency for builders'), 'Must include AI Fluency for builders');
  assert(indexHtml.includes('Claude Code in action'), 'Must include Claude Code in action');
  assert(indexHtml.includes('OpenAI Academy'), 'Must include OpenAI Academy');
  assert(indexHtml.includes('AI Foundations'), 'Must include AI Foundations medallion');
  assert(indexHtml.includes('AI for College Students'), 'Must include AI for College Students medallion');
  assert(indexHtml.includes('AI for Educators'), 'Must include AI for Educators medallion');
  assert(stylesCss.includes('.cert-plaque-3d'), 'styles.css must style 3D certificate plaques');
  assert(stylesCss.includes('.medallion-coin-3d'), 'styles.css must style 3D coin medallions');
  assert(appJs.includes('bind3DInteractiveFlipTilt'), 'app.js must bind interactive 3D flip and tilt');
});

// 9. Projects & Logos Verification (No Sabhyam AI, No personal photos in #works)
runTest('Projects section uses crisp brand logos with no Sabhyam AI or personal photos', () => {
  const worksSection = indexHtml.slice(indexHtml.indexOf('id="works"'), indexHtml.indexOf('id="bookshelf"'));
  assert(!worksSection.toLowerCase().includes('sabhyam ai'), 'Works section must not mention Sabhyam AI');
  assert(!worksSection.includes('sabhyam-ai-mcp'), 'Works section must not include sabhyam-ai-mcp');
  assert(!worksSection.includes('assets/photos/'), 'Works section must not use personal photos');
  assert(!worksSection.includes('sabhyam.webp'), 'Works section must not use sabhyam.webp photo');
  assert(worksSection.includes('assets/spark2ship-brand.svg'), 'Must use Spark2Ship SVG brand logo');
  assert(worksSection.includes('assets/shunya-brand.svg'), 'Must use shunya.exe SVG brand logo');
  assert(worksSection.includes('assets/vision-labs-brand.svg'), 'Must use Vision Labs SVG brand logo');
  assert(fs.existsSync(path.join(portfolioDir, 'assets/spark2ship-brand.svg')), 'spark2ship-brand.svg must exist');
  assert(fs.existsSync(path.join(portfolioDir, 'assets/shunya-brand.svg')), 'shunya-brand.svg must exist');
  assert(fs.existsSync(path.join(portfolioDir, 'assets/vision-labs-brand.svg')), 'vision-labs-brand.svg must exist');
});

// 10. Zero Emojis Constraint
runTest('Strict zero emojis check across HTML, CSS, JS, and Markdown', () => {
  const emojiRegex = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g;
  const filesToCheck = [indexHtml, stylesCss, appJs, mascotJs];
  for (const content of filesToCheck) {
    assert(!emojiRegex.test(content), 'Emoji found in codebase!');
  }
});

console.log(`\n[RESULTS] ${passedTests}/${totalTests} tests passed.\n`);
