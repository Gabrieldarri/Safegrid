export type GuideCategory = 'brand' | 'strom' | 'vand' | 'vejr' | 'evakuering';

export type Guide = {
  id: string;
  title: string;
  description: string;
  body: string;
  category: GuideCategory;
};
