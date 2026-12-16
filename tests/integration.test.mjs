import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');

test('integration: dist contains fiscalis, agrocontrol-erp, and al-tiro-pos case studies without live canvas showcase', () => {
  const fiscalisHtmlPath = path.resolve(distDir, 'casos/fiscalis/index.html');
  assert.ok(fs.existsSync(fiscalisHtmlPath), 'dist/casos/fiscalis/index.html must exist');
  const fiscalisHtml = fs.readFileSync(fiscalisHtmlPath, 'utf-8');
  assert.equal(fiscalisHtml.includes('id="fiscalis-canvas"'), false, 'Live Fiscalis canvas showcase must be removed');

  const agrocontrolHtmlPath = path.resolve(distDir, 'casos/agrocontrol-erp/index.html');
  assert.ok(fs.existsSync(agrocontrolHtmlPath), 'dist/casos/agrocontrol-erp/index.html must exist');

  const alTiroHtmlPath = path.resolve(distDir, 'casos/al-tiro-pos/index.html');
  assert.ok(fs.existsSync(alTiroHtmlPath), 'dist/casos/al-tiro-pos/index.html must exist');
});

test('integration: index removes Fiscalis live showcase and nature copy, and features AgroControl ERP & Al Tiro POS', () => {
  const indexHtmlPath = path.resolve(distDir, 'index.html');
  assert.ok(fs.existsSync(indexHtmlPath), 'dist/index.html must exist');

  const html = fs.readFileSync(indexHtmlPath, 'utf-8');
  assert.equal(html.includes('id="fiscalis-cinematic-banner"'), false, 'Index must not include Fiscalis cinematic banner');
  assert.equal(html.includes('id="fiscalis-popup-dialog"'), false, 'Index must not include Fiscalis popup dialog');
  assert.equal(html.includes('naturaleza y la tecnología'), false, 'Index must not include nature/tech balance copy');
  assert.ok(html.includes('AgroControl ERP'), 'Index must feature AgroControl ERP');
  assert.ok(html.includes('Al Tiro POS'), 'Index must feature Al Tiro POS');
});

test('integration: navbar contains streamlined flat navigation without dropdown clutter', () => {
  const indexHtmlPath = path.resolve(distDir, 'index.html');
  const html = fs.readFileSync(indexHtmlPath, 'utf-8');

  assert.ok(html.includes('href="/#proyectos"'), 'Navbar must link to /#proyectos');
  assert.ok(html.includes('href="/#enfoque"'), 'Navbar must link to /#enfoque');
  assert.ok(html.includes('href="/#perfil"'), 'Navbar must link to /#perfil');
  assert.ok(html.includes('id="mobile-menu-btn"'), 'Navbar must include mobile menu button');
  assert.equal(html.includes('dropdown-menu'), false, 'Navbar must not include dropdown clutter');
});

test('integration: styles contain 60-30-10 white-black-purple palette tokens and custom scrollbars', () => {
  const globalCssPath = path.resolve(rootDir, 'src/styles/global.css');
  const css = fs.readFileSync(globalCssPath, 'utf-8');

  assert.ok(css.includes('#ffffff'), 'Must include 60% white background/surface #ffffff');
  assert.ok(css.includes('#0b0b0f'), 'Must include 30% black ink/container #0b0b0f');
  assert.ok(css.includes('#6d28d9'), 'Must include 10% purple primary accent #6d28d9');
  assert.ok(css.includes('::-webkit-scrollbar'), 'Must configure custom scrollbars');
});

test('integration: accessibility and text-to-speech module are present in built output', () => {
  const indexHtmlPath = path.resolve(distDir, 'index.html');
  const html = fs.readFileSync(indexHtmlPath, 'utf-8');

  // Verify skip to main content link for screen readers and keyboard users
  assert.ok(html.includes('id="skip-to-main"'), 'Must contain skip-to-main link');
  assert.ok(html.includes('href="#main"'), 'Skip link must point to #main');

  // Verify floating accessibility widget and speech synthesis controls
  assert.ok(html.includes('id="accessibility-widget"'), 'Must contain accessibility-widget');
  assert.ok(html.includes('id="a11y-toggle-btn"'), 'Must contain accessibility toggle button');
  assert.ok(html.includes('id="a11y-panel"'), 'Must contain accessibility dialog panel');
  assert.ok(html.includes('id="a11y-tts-play"'), 'Must contain TTS play button');
  assert.ok(html.includes('id="a11y-tts-pause"'), 'Must contain TTS pause button');
  assert.ok(html.includes('id="a11y-tts-stop"'), 'Must contain TTS stop button');
  assert.ok(html.includes('id="a11y-tts-status"'), 'Must contain live region status for screen readers');

  // Verify visual accessibility settings (contrast, motion, font-size)
  assert.ok(html.includes('id="a11y-toggle-contrast"'), 'Must contain contrast toggle switch');
  assert.ok(html.includes('id="a11y-toggle-motion"'), 'Must contain motion reduction toggle switch');
  assert.ok(html.includes('id="a11y-toggle-dyslexic"'), 'Must contain readable font toggle switch');
});

test('integration: navbar deep anchors resolve to valid targets across pages', () => {
  // Check index anchors
  const indexHtml = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf-8');
  assert.ok(indexHtml.includes('id="hero"'), 'index.html must contain id="hero"');
  assert.ok(indexHtml.includes('id="proyectos"'), 'index.html must contain id="proyectos"');
  assert.ok(indexHtml.includes('id="enfoque"'), 'index.html must contain id="enfoque"');
  assert.ok(indexHtml.includes('id="perfil"'), 'index.html must contain id="perfil"');
  assert.ok(indexHtml.includes('id="contact"'), 'index.html must contain id="contact"');
  assert.ok(indexHtml.includes('id="contact-form"'), 'index.html must contain id="contact-form"');

  // Check career anchors
  const careerHtml = fs.readFileSync(path.resolve(distDir, 'career/index.html'), 'utf-8');
  assert.ok(careerHtml.includes('id="quick-evidence"'), 'career/index.html must contain id="quick-evidence"');
  assert.ok(careerHtml.includes('id="stack-hierarchy"'), 'career/index.html must contain id="stack-hierarchy"');
  assert.ok(careerHtml.includes('id="education"'), 'career/index.html must contain id="education"');

  // Check metodologia anchors
  const metodologiaHtml = fs.readFileSync(path.resolve(distDir, 'metodologia/index.html'), 'utf-8');
  assert.ok(metodologiaHtml.includes('id="solid"'), 'metodologia/index.html must contain id="solid"');
  assert.ok(metodologiaHtml.includes('id="defensive"'), 'metodologia/index.html must contain id="defensive"');
});


