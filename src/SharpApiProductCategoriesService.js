const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');
const { name, version } = require('../package.json');

/**
 * Service for generating product categories using SharpAPI.com
 */
class SharpApiProductCategoriesService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiProductCategoriesService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, `${name}/${version}`);
  }

  /**
   * Generates a list of suitable categories for the product with relevance weights as a float value (1.0-10.0)
   * where 10 equals 100%, the highest relevance score. Provide the product name and its parameters
   * to get the best category matches possible. Comes in handy with populating
   * product catalogue data and bulk products' processing.
   *
   * @param {string} productName
   * @param {string|null} language
   * @param {number|null} maxQuantity
   * @param {string|null} voiceTone
   * @param {string|null} context
   * @returns {Promise<string>} - The status URL.
   */
  async productCategories(productName, language = null, maxQuantity = null, voiceTone = null, context = null) {
    const data = { content: productName };
    if (language) data.language = language;
    if (maxQuantity) data.max_quantity = maxQuantity;
    if (voiceTone) data.voice_tone = voiceTone;
    if (context) data.context = context;

    const response = await this.makeRequest('POST', '/ecommerce/product_categories', data);
    return this.parseStatusUrl(response);
  }
}

module.exports = { SharpApiProductCategoriesService };