import { ProcessingOptions, ProcessingResult } from '../types';

// ------------------ STOPWORDS ------------------
const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
  'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been',
  'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
  'should', 'could', 'may', 'might', 'must', 'can', 'this', 'that',
  'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they',
  'what', 'which', 'who', 'when', 'where', 'why', 'how'
]);

// ------------------ LEMMA MAP ------------------
const LEMMA_MAP: Record<string, string> = {
  'running': 'run', 'runs': 'run', 'ran': 'run',
  'walking': 'walk', 'walks': 'walk', 'walked': 'walk',
  'eating': 'eat', 'eats': 'eat', 'ate': 'eat',
  'going': 'go', 'goes': 'go', 'went': 'go', 'gone': 'go',
  'having': 'have', 'has': 'have', 'had': 'have',
  'doing': 'do', 'does': 'do', 'did': 'do', 'done': 'do',
  'saying': 'say', 'says': 'say', 'said': 'say',
  'making': 'make', 'makes': 'make', 'made': 'make',
  'taking': 'take', 'takes': 'take', 'took': 'take', 'taken': 'take',
  'coming': 'come', 'comes': 'come', 'came': 'come',
  'seeing': 'see', 'sees': 'see', 'saw': 'see', 'seen': 'see',
  'getting': 'get', 'gets': 'get', 'got': 'get', 'gotten': 'get',
  'giving': 'give', 'gives': 'give', 'gave': 'give', 'given': 'give',
  'finding': 'find', 'finds': 'find', 'found': 'find',
  'thinking': 'think', 'thinks': 'think', 'thought': 'think',
  'telling': 'tell', 'tells': 'tell', 'told': 'tell',
  'becoming': 'become', 'becomes': 'become', 'became': 'become',
  'leaving': 'leave', 'leaves': 'leave', 'left': 'leave',
  'feeling': 'feel', 'feels': 'feel', 'felt': 'feel',
  'bringing': 'bring', 'brings': 'bring', 'brought': 'bring',
  'beginning': 'begin', 'begins': 'begin', 'began': 'begin', 'begun': 'begin',
  'keeping': 'keep', 'keeps': 'keep', 'kept': 'keep',
  'holding': 'hold', 'holds': 'hold', 'held': 'hold',
  'writing': 'write', 'writes': 'write', 'wrote': 'write', 'written': 'write',
  'standing': 'stand', 'stands': 'stand', 'stood': 'stand',
  'hearing': 'hear', 'hears': 'hear', 'heard': 'hear',
  'letting': 'let', 'lets': 'let',
  'meaning': 'mean', 'means': 'mean', 'meant': 'mean',
  'setting': 'set', 'sets': 'set',
  'meeting': 'meet', 'meets': 'meet', 'met': 'meet',
  'playing': 'play', 'plays': 'play', 'played': 'play',
  'moving': 'move', 'moves': 'move', 'moved': 'move',
  'liking': 'like', 'likes': 'like', 'liked': 'like',
  'living': 'live', 'lives': 'live', 'lived': 'live',
  'believing': 'believe', 'believes': 'believe', 'believed': 'believe',
  'happening': 'happen', 'happens': 'happen', 'happened': 'happen',
  'appearing': 'appear', 'appears': 'appear', 'appeared': 'appear',
  'producing': 'produce', 'produces': 'produce', 'produced': 'produce',
  'children': 'child', 'men': 'man', 'women': 'woman', 'people': 'person',
  'teeth': 'tooth', 'feet': 'foot', 'mice': 'mouse', 'geese': 'goose'
};

// ------------------ POS Reference ------------------
const COMMON_NOUNS = new Set(['time', 'person', 'year', 'way', 'day', 'thing', 'man', 'world', 'life']);
const COMMON_VERBS = new Set(['be', 'have', 'do', 'say', 'get', 'make', 'go', 'know', 'take', 'see']);
const COMMON_ADJS = new Set(['good', 'new', 'first', 'last', 'long', 'great', 'little', 'own', 'other']);

// ------------------ HELPERS ------------------
export const cleanText = (text: string): string => {
  let clean = text.replace(/<.*?>/g, ''); // Remove HTML
  clean = clean.replace(/[^a-zA-Z\s]/g, ''); // Keep only letters and spaces
  clean = clean.replace(/\s+/g, ' ').trim(); // Remove extra spaces
  return clean;
};

export const tokenize = (text: string): string[] =>
  text.split(/\s+/).filter(w => w.length > 0);

export const lowercase = (text: string): string => text.toLowerCase();

export const removeStopwords = (tokens: string[]): string[] =>
  tokens.filter(t => !STOP_WORDS.has(t.toLowerCase()));

export const lemmatize = (tokens: string[]): string[] =>
  tokens.map(t => LEMMA_MAP[t.toLowerCase()] || t);

export const stem = (tokens: string[]): string[] =>
  tokens.map(t => {
    let w = t.toLowerCase();
    if (w.endsWith('sses')) return w.slice(0, -2);
    if (w.endsWith('ies')) return w.slice(0, -3) + 'y';
    if (w.endsWith('ss')) return w;
    if (w.endsWith('s') && w.length > 2) return w.slice(0, -1);
    if (w.endsWith('ed')) return w.slice(0, -2);
    if (w.endsWith('ing')) return w.slice(0, -3);
    return w;
  });

export const extractVocabulary = (tokens: string[]): string[] =>
  Array.from(new Set(tokens)).sort();

export const createBagOfWords = (tokens: string[]): Record<string, number> => {
  const bow: Record<string, number> = {};
  tokens.forEach(t => (bow[t] = (bow[t] || 0) + 1));
  return bow;
};

export const calculateTF = (tokens: string[]): Record<string, number> => {
  const bow = createBagOfWords(tokens);
  const total = tokens.length;
  const tf: Record<string, number> = {};
  Object.keys(bow).forEach(word => (tf[word] = bow[word] / total));
  return tf;
};

export const calculateTFIDF = (text: string, tokens: string[]): Record<string, number> => {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const documentCount = sentences.length;
  const df: Record<string, number> = {};

  sentences.forEach(sentence => {
    const sentTokens = new Set(tokenize(sentence.toLowerCase()));
    sentTokens.forEach(word => (df[word] = (df[word] || 0) + 1));
  });

  const tf = calculateTF(tokens);
  const tfidf: Record<string, number> = {};
  Object.keys(tf).forEach(word => {
    const idf = Math.log(documentCount / (df[word.toLowerCase()] || 1));
    tfidf[word] = tf[word] * idf;
  });

  return tfidf;
};

export const posTag = (tokens: string[]): Array<{ word: string; tag: string }> =>
  tokens.map(t => {
    const lower = t.toLowerCase();
    if (COMMON_NOUNS.has(lower)) return { word: t, tag: 'NOUN' };
    if (COMMON_VERBS.has(lower)) return { word: t, tag: 'VERB' };
    if (COMMON_ADJS.has(lower)) return { word: t, tag: 'ADJ' };
    if (/ing$|ed$/.test(lower)) return { word: t, tag: 'VERB' };
    if (/ly$/.test(lower)) return { word: t, tag: 'ADV' };
    if (/tion$|ment$|ness$|ity$/.test(lower)) return { word: t, tag: 'NOUN' };
    return { word: t, tag: 'NOUN' };
  });

// ------------------ MAIN PIPELINE ------------------
export const processText = (text: string, options: ProcessingOptions): ProcessingResult => {
  const result: ProcessingResult = { original: text };
  
  // Step 1: Cleaning (always first if any step selected)
  let processedText = cleanText(text);
  result.cleaned = processedText;

  // Step 2: Lowercase
  if (options.lowercasing) {
    processedText = lowercase(processedText);
    result.lowercased = processedText;
  }

  // Step 3: Tokenization
  let tokens = tokenize(processedText);
  if (options.tokenization) result.tokens = [...tokens];

  // Step 4: Stopword Removal
  if (options.stopwordRemoval) {
    tokens = removeStopwords(tokens);
    result.stopwordsRemoved = [...tokens];
  }

  // Step 5: Lemmatization
  if (options.lemmatization) {
    tokens = lemmatize(tokens);
    result.lemmatized = [...tokens];
  }

  // Step 6: Stemming
  if (options.stemming) {
    tokens = stem(tokens);
    result.stemmed = [...tokens];
  }

  // Step 7: Vocabulary
  if (options.vocabulary) result.vocabulary = extractVocabulary(tokens);

  // Step 8: Bag of Words
  if (options.bagOfWords) result.bagOfWords = createBagOfWords(tokens);

  // Step 9: TF and TF-IDF
  if (options.tf) result.tf = calculateTF(tokens);
  if (options.tfidf) result.tfidf = calculateTFIDF(processedText, tokens);

  // Step 10: POS Tagging
  if (options.posTagging) result.posTagged = posTag(tokens);

  return result;
};

// ------------------ FULL PIPELINE ------------------
export const processFullPipeline = (text: string): ProcessingResult => {
  const options: ProcessingOptions = {
    tokenization: true,
    lowercasing: true,
    stopwordRemoval: true,
    lemmatization: true,
    stemming: true,
    vocabulary: true,
    bagOfWords: true,
    tf: true,
    tfidf: true,
    posTagging: true,
  };
  return processText(text, options);
};
