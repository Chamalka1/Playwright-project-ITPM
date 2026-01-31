/**
 * Page Object Model for Swift Translator website
 */
class SwiftTranslatorPage {
  constructor(page) {
    this.page = page;
    
    // Selectors - based on actual HTML structure
    this.singlishTextarea = 'textarea[placeholder*="Singlish Text"]';
    this.sinhalaOutput = '.card:has(.panel-title:has-text("Sinhala")) .bg-slate-50';
    this.clearButton = 'button[aria-label="Clear"]';
    this.swapButton = 'button[title="Swap Languages"]';
    this.copyButton = 'button[title="Copy"]';
    this.helpButton = 'button:has-text("Help")';
    this.typingLanguageSelect = 'select.card';
    this.wordAutocorrectToggle = 'input[type="checkbox"]';
  }

  /**
   * Navigate to the Swift Translator website
   */
  async goto() {
    await this.page.goto('/');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Enter text in the Singlish input field
   * @param {string} text - Text to enter
   */
  async enterSinglishText(text) {
    const textarea = this.page.locator('textarea').first();
    await textarea.clear();
    await textarea.fill(text);
    // Trigger input event to ensure translation is triggered
    await textarea.dispatchEvent('input');
    // Wait a bit for the translation to process
    await this.page.waitForTimeout(3000);
  }

  /**
   * Get the translated Sinhala text
   * @returns {Promise<string>} Translated text
   */
  async getSinhalaOutput() {
    // Try multiple selector strategies
    let output = this.page.locator('.card:has(.panel-title:has-text("Sinhala")) .bg-slate-50').first();
    
    // If that doesn't work, try alternative selector
    if (!(await output.count())) {
      output = this.page.locator('div.bg-slate-50').filter({ hasText: /./ }).first();
    }
    
    await output.waitFor({ state: 'visible', timeout: 15000 });
    const text = await output.textContent();
    return text ? text.trim() : '';
  }

  /**
   * Clear the input field
   */
  async clearInput() {
    await this.page.locator(this.clearButton).first().click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Click the swap languages button
   */
  async swapLanguages() {
    await this.page.locator(this.swapButton).click();
    await this.page.waitForTimeout(1000);
  }

  /**
   * Click the copy button for Singlish input
   */
  async copySinglishText() {
    const copyButtons = this.page.locator('button[title="Copy"]');
    await copyButtons.first().click();
  }

  /**
   * Click the copy button for Sinhala output
   */
  async copySinhalaText() {
    const copyButtons = this.page.locator('button[title="Copy"]');
    await copyButtons.nth(1).click();
  }

  /**
   * Get the current text in Singlish input field
   * @returns {Promise<string>} Current text
   */
  async getSinglishInput() {
    const textarea = this.page.locator(this.singlishTextarea).first();
    return await textarea.inputValue();
  }

  /**
   * Check if the output area is empty
   * @returns {Promise<boolean>} True if empty
   */
  async isOutputEmpty() {
    const output = await this.getSinhalaOutput();
    return !output || output.trim() === '';
  }

  /**
   * Wait for translation to complete
   * @param {number} timeout - Maximum wait time in ms
   */
  async waitForTranslation(timeout = 15000) {
    // Wait for the output to be populated
    // The translation happens automatically, so we wait for content
    try {
      await this.page.waitForFunction(
        () => {
          const outputs = document.querySelectorAll('.bg-slate-50');
          for (const output of outputs) {
            if (output.textContent && output.textContent.trim().length > 0) {
              return true;
            }
          }
          return false;
        },
        { timeout }
      );
    } catch (e) {
      // If timeout, check if output exists (might be empty for some cases)
      console.log('Translation wait timeout, checking current state...');
    }
  }

  /**
   * Toggle Word Autocorrect feature
   * @param {boolean} enable - True to enable, false to disable
   */
  async toggleWordAutocorrect(enable) {
    const toggle = this.page.locator(this.wordAutocorrectToggle).first();
    const isChecked = await toggle.isChecked();
    if ((enable && !isChecked) || (!enable && isChecked)) {
      await toggle.click();
      await this.page.waitForTimeout(500);
    }
  }

  /**
   * Select typing language
   * @param {string} language - 'english' or 'sinhala'
   */
  async selectTypingLanguage(language) {
    await this.page.locator(this.typingLanguageSelect).selectOption(language);
    await this.page.waitForTimeout(500);
  }
}

module.exports = SwiftTranslatorPage;
