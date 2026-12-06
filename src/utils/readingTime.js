const WORDS_PER_MINUTE = 200;

const calculateReadingTime = (markdownContent) => {
  if (!markdownContent || markdownContent.trim().length === 0) {
    return 1;
  }

  // Strip Markdown syntax so only readable prose is counted
  let text = markdownContent
    .replace(/```[\s\S]*?```/g, " ") // fenced code blocks
    .replace(/`[^`]*`/g, " ") // inline code
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1") // images — keep alt text
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links — keep link text
    .replace(/#{1,6}\s+/g, " ") // headings
    .replace(/[*_]{1,2}/g, " ") // bold / italic markers
    .replace(/^\s*[-*+]\s+/gm, " ") // unordered lists
    .replace(/^\s*\d+\.\s+/gm, " "); // ordered lists

  const words = text.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const minutes = Math.ceil(wordCount / WORDS_PER_MINUTE);
  return Math.max(1, minutes);
};

export default calculateReadingTime;
