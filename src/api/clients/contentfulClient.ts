import ky, { type KyInstance } from 'ky';

class ContentfulClient {
  private readonly client: KyInstance;

  constructor() {
    const SPACE_ID = import.meta.env.VITE_CONTENTFUL_SPACE_ID;
    const ENVIRONMENT = 'master';
    const apiUrl = `https://graphql.contentful.com/content/v1/spaces/${SPACE_ID}/environments/${ENVIRONMENT}`;
    const token = import.meta.env.VITE_CONTENTFUL_DELIVERY_TOKEN;

    this.client = ky.create({
      prefix: apiUrl,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
  }

  async query<T = unknown>(query: string): Promise<T> {
    const json = await this.client.post('', { json: { query } }).json<{ data: T }>();

    return json.data;
  }
}

export const contentfulClient = new ContentfulClient();
