type WordPressPageContent = {
  title?: string;
  intro?: string;
};

export function getWordPressPageContent(route: string): WordPressPageContent {
  const pages = (window as Window & { BOOM_WP_CONTENT?: Record<string, WordPressPageContent> }).BOOM_WP_CONTENT;
  return pages?.[route] ?? {};
}
