const { SharpApiProductCategoriesService } = require('../src');
const { version } = require('../package.json');

const STATUS_URL = 'https://sharpapi.com/api/v1/ecommerce/product_categories/job/status/abc';

describe('SharpApiProductCategoriesService', () => {
  let service;
  let makeRequest;

  beforeEach(() => {
    service = new SharpApiProductCategoriesService('test-api-key');
    makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue({ data: { status_url: STATUS_URL } });
  });

  test('posts only the product name to /ecommerce/product_categories and returns the status URL', async () => {
    const statusUrl = await service.productCategories('Razer Blade 16 gaming laptop');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/ecommerce/product_categories', { content: 'Razer Blade 16 gaming laptop' });
    expect(statusUrl).toBe(STATUS_URL);
  });

  test('sends the optional parameters under their API field names', async () => {
    await service.productCategories('Razer Blade 16 gaming laptop', 'Spanish', 3, 'neutral', 'Electronics store.');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/ecommerce/product_categories', {
      content: 'Razer Blade 16 gaming laptop',
      language: 'Spanish',
      max_quantity: 3,
      voice_tone: 'neutral',
      context: 'Electronics store.',
    });
  });

  test('sends the package version in the User-Agent', () => {
    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-product-categories/${version}`);
  });
});
