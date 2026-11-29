export class Process {}

export enum UniqueShopType {
  TIKTOK = 'TIKTOK',
  EBAY = 'EBAY',
  AMAZON = 'AMAZON',
}

export interface ProductInStockWithAnalysis {
  analysis: string;
  inStock: boolean;
  isMainProductPage: boolean;
  isNamedProduct: boolean;
  packagingTypeMatch: boolean;
  price: number;
  currencyCode: string;
  conciseReason: string;
  detectedVariant: string;
  detectedFullName: string;
  editionMatch: boolean;
  justifications: Justification;
  loadedData: boolean;
  hasMixedSignals: boolean;
  hasMixedSignalsExplain: string;
  soft404: boolean;
  scores: {
    isMainProductPage: number;
    isNamedProduct: number;
    packagingTypeMatch: number;
    editionMatch: number;
  };
}

export interface ProductInStockWithAnalysisStripped {
  analysis: string;
  inStock: boolean;
  price: number;
  currencyCode: string;
  conciseReason: string;
  specificUrl: string;
  pageAllText: string;
  pageTitle: string;
  count: number;
  hash: string;
  shopifySite: boolean;
  variantId: null | string;
  priceInRange: boolean;
  editionMatch: boolean;
  packagingTypeMatch: boolean;
  loadedData: boolean;
  hasMixedSignals: boolean;
}

export interface Justification {
  inStock: string;
  price: string;
  currencyCode: string;
  isMainProductPage: string;
  isNamedProduct: string;
  packagingTypeMatch: string;
  editionMatch: string;
}

export interface TestTwoInterface {
  url: string;
  inStock: boolean;
  price: number;
  productName: string;
  specificUrl: string;
  hash: string;
  count: number;
  shopifySite: boolean;
}

export interface UpdatePagePayloadInterface {
  url: string;
  shopWebsite: string;
  inStock: boolean;
  price: number;
  productName: string;
  webPageId: string;
  hash: string;
  count: number;
  shopifySite: boolean;
  pageAllText: string;
  pageTitle: string;
  lastScanned: Date;
}
export type PageInfoBatchInput = {
  links: string[];
  currency: string;
  country: string;
  shopifySite: boolean;
};

export type PageInfoBatchAdded = {
  html: string;
  mainText: string;
  shopyifySite: boolean;
  base64Image: string;
  specificUrl: string;
  status: number;
};
