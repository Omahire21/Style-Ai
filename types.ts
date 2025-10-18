export interface OutfitItem {
  itemName: string;
  searchTerm: string;
}

export interface GeneratedOutfit {
  title: string;
  mainImagePrompt: string;
  imageUrl?: string;
  justification: string;
  items: OutfitItem[];
}

export interface ClosetItem {
  id: string;
  name: string;
  category: string;
  color: string;
  imageUrl: string;
}

// Fix: Add and export a shared 'Screen' type.
export type Screen = 'home' | 'closet' | 'insights';
