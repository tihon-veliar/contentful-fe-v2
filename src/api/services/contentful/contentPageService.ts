import { contentfulClient } from '../../clients/contentfulClient';
import type { Document } from '@contentful/rich-text-types';

export type PageCollectionResponse = {
  pageCollection: {
    items: PageItem[];
  };
};

export interface RichTextCMSI {
  json: Document;
}

export type CMSAsset = {
  url: string;
  title: string;
} | null;

export type PageItem = {
  sys: {
    id: string;
  };
  intro: RichTextCMSI;
  headerImage: null | CMSAsset;
  title: string;
};

export type RichTextDocument = {
  nodeType: 'document';
  data: Record<string, unknown>;
  content: RichTextNode[];
};

export type RichTextNode = ParagraphNode | TextNode;

export type ParagraphNode = {
  nodeType: 'paragraph';
  data: Record<string, unknown>;
  content: TextNode[];
};

export type TextNode = {
  nodeType: 'text';
  value: string;
  marks: unknown[];
  data: Record<string, unknown>;
};

export const fetchPageContent = async (slug: string) => {
  const query = `
    query {
      pageCollection(where: { slug: "${slug}" }, limit: 1) {
        items {
          sys { id }
          title
          intro {
            json
          }
          headerImage {
            url
            title
          }
        }
      }
    }
  `;

  const data = (await contentfulClient.query(query)) as PageCollectionResponse;
  return data.pageCollection?.items?.[0] ?? null;
};
