export interface Surah {
  id: number;
  name_arabic: string;
  revelation_place: 'makkah' | 'madinah';
  verses_count: number;
}

export interface Verse {
  id: number;
  verse_key: string;
  text_uthmani: string;
}

export interface Tafsir {
  id: number;
  text: string;
  verse_key: string;
}

export interface Reciter {
  id: number;
  name: string;
}

export interface AudioFile {
  verse_key: string;
  url: string;
}

export interface SearchResultItem {
  verse_key: string;
  text_uthmani: string;
}