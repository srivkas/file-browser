import type { ImageDimensions } from './image';
import type { RelativeTime } from './time';

const UNITS = ['B', 'KB', 'MB', 'GB', 'TB'];

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < UNITS.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${value.toFixed(value < 10 ? 1 : 0)} ${UNITS[unit]}`;
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleString();
}

/** "just now", "1 day ago", "3 days ago". */
export function formatRelativeTime(time: RelativeTime): string {
  if (time.unit === 'now') return 'just now';
  return `${time.count} ${time.unit}${time.count === 1 ? '' : 's'} ago`;
}

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

/** "3 files · 2 images", "1 file · 1 image". */
export function formatSummary(summary: { files: number; images: number }): string {
  return `${plural(summary.files, 'file')} · ${plural(summary.images, 'image')}`;
}

/** "1,204". */
export function formatLineCount(count: number): string {
  return count.toLocaleString('en-US');
}

/** "1,204", grouped like the line count. */
export function formatWordCount(count: number): string {
  return count.toLocaleString('en-US');
}

/** "Under a minute", "1 min read", "5 min read". */
export function formatReadingTime(minutes: number): string {
  return minutes < 1 ? 'Under a minute' : `${minutes} min read`;
}

export function extension(name: string): string {
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(dot + 1).toLowerCase() : '';
}

/** Shown when a value can't be found out. */
const UNKNOWN = 'Unknown';

/** Human-readable type: the browser's MIME type, else the extension. */
export function fileType(file: File): string {
  if (file.type) return file.type;
  const ext = extension(file.name);
  return ext ? `.${ext} file` : UNKNOWN;
}

export const PREVIEW_TITLE = 'Preview';

const PREVIEW_MESSAGES = {
  loading: 'Loading…',
  'too-large': 'File too large to preview',
  empty: 'Empty file',
} as const;

/** The one-line message shown in place of preview content. */
export function formatPreviewMessage(kind: keyof typeof PREVIEW_MESSAGES): string {
  return PREVIEW_MESSAGES[kind];
}

/** Text of an image placeholder: its alt text, or "Image" when it has none. */
export function formatImagePlaceholder(alt: string): string {
  return alt.trim() ? alt : 'Image';
}

const TREE_ACTIONS = {
  'expand-all': 'Expand all',
  'collapse-all': 'Collapse all',
} as const;

/** Label of a button above the file tree. */
export function formatTreeAction(kind: keyof typeof TREE_ACTIONS): string {
  return TREE_ACTIONS[kind];
}

const TREE_FILTER = {
  placeholder: 'Filter',
  label: 'Filter files',
  'no-match': 'No files match.',
} as const;

/** Text of the filter box above the file tree, and of the message when nothing matches. */
export function formatTreeFilter(kind: keyof typeof TREE_FILTER): string {
  return TREE_FILTER[kind];
}

/** Accessible name of the breadcrumb above the file name. */
export const BREADCRUMB_LABEL = 'File location';

/** Shown between two folders in the breadcrumb. */
export const BREADCRUMB_SEPARATOR = '/';

const DETAIL_LABELS = {
  size: 'Size',
  type: 'Type',
  modified: 'Modified',
  lines: 'Lines',
  words: 'Words',
  'reading-time': 'Reading time',
  dimensions: 'Dimensions',
} as const;

/** Name of a row in the file's details. */
export function formatDetailLabel(kind: keyof typeof DETAIL_LABELS): string {
  return DETAIL_LABELS[kind];
}

/** "640 × 480 px", or "Unknown" when the size couldn't be read. */
export function formatDimensions(dimensions: ImageDimensions | null): string {
  return dimensions ? `${dimensions.width} × ${dimensions.height} px` : UNKNOWN;
}

const IMAGE_TEXT = {
  loading: 'Loading image…',
  'exif-title': 'EXIF',
  'no-exif': 'No EXIF data.',
} as const;

/** Text of an image's details: its loading message, EXIF heading, and the message when it has no EXIF. */
export function formatImageText(kind: keyof typeof IMAGE_TEXT): string {
  return IMAGE_TEXT[kind];
}

/** Label of the button that opens a folder. */
export const CHOOSE_FOLDER_LABEL = 'Choose folder';
