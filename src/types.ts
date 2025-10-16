export interface ProcessingOptions {
  tokenization: boolean;
  lowercasing: boolean;
  stopwordRemoval: boolean;
  lemmatization: boolean;
  stemming: boolean;
  vocabulary: boolean;
  bagOfWords: boolean;
  tf: boolean;
  tfidf: boolean;
  posTagging: boolean;
}

export interface ProcessingResult {
  original?: string;
  tokens?: string[];
  lowercased?: string;
  stopwordsRemoved?: string[];
  lemmatized?: string[];
  stemmed?: string[];
  vocabulary?: string[];
  bagOfWords?: Record<string, number>;
  tf?: Record<string, number>;
  tfidf?: Record<string, number>;
  posTagged?: Array<{ word: string; tag: string }>;
}
