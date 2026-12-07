import { describe, expect, it } from 'vitest';
import {
  CHOOSE_FOLDER_LABEL,
  extension,
  fileType,
  formatBytes,
  formatDetailLabel,
  formatDimensions,
  formatImageText,
  formatImagePlaceholder,
  formatLineCount,
  formatPreviewMessage,
  formatReadingTime,
  formatTreeAction,
  formatTreeFilter,
  formatRelativeTime,
} from './format';
import { formatExif } from './image';

describe('formatBytes', () => {
  it('formats across units', () => {
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(1023)).toBe('1023 B');
    expect(formatBytes(1536)).toBe('1.5 KB');
    expect(formatBytes(25 * 1024 * 1024)).toBe('25 MB');
  });
});

describe('fileType', () => {
  it('prefers MIME type and falls back to extension', () => {
    expect(fileType(new File([], 'a.png', { type: 'image/png' }))).toBe('image/png');
    expect(fileType(new File([], 'notes.MD'))).toBe('.md file');
    expect(fileType(new File([], 'Makefile'))).toBe('Unknown');
    expect(extension('.bashrc')).toBe('');
  });
});

describe('formatExif', () => {
  it('keeps readable values and drops binary data', () => {
    const rows = formatExif({
      Make: 'Canon',
      FNumber: 2.8,
      ExposureTime: 0.0012345,
      Flash: false,
      GPSVersionID: [2, 3, 0, 0],
      MakerNote: new Uint8Array(10),
      Empty: '  ',
    });
    expect(rows).toEqual([
      ['Make', 'Canon'],
      ['FNumber', '2.8'],
      ['ExposureTime', '0.0012'],
      ['Flash', 'No'],
      ['GPSVersionID', '2, 3, 0, 0'],
    ]);
  });
});

describe('formatRelativeTime', () => {
  it('pluralises and handles now', () => {
    expect(formatRelativeTime({ unit: 'now' })).toBe('just now');
    expect(formatRelativeTime({ unit: 'minute', count: 1 })).toBe('1 minute ago');
    expect(formatRelativeTime({ unit: 'day', count: 2 })).toBe('2 days ago');
    expect(formatRelativeTime({ unit: 'year', count: 2 })).toBe('2 years ago');
  });
});

describe('formatLineCount', () => {
  it('groups thousands', () => {
    expect(formatLineCount(0)).toBe('0');
    expect(formatLineCount(1204)).toBe('1,204');
    expect(formatLineCount(1234567)).toBe('1,234,567');
  });
});

describe('formatReadingTime', () => {
  it('says Under a minute for 0, and "n min read" otherwise', () => {
    expect(formatReadingTime(0)).toBe('Under a minute');
    expect(formatReadingTime(1)).toBe('1 min read');
    expect(formatReadingTime(12)).toBe('12 min read');
  });
});

describe('formatPreviewMessage', () => {
  it('one line per preview state', () => {
    expect(formatPreviewMessage('loading')).toBe('Loading…');
    expect(formatPreviewMessage('too-large')).toBe('File too large to preview');
    expect(formatPreviewMessage('empty')).toBe('Empty file');
  });
});

describe('formatImagePlaceholder', () => {
  it('shows the alt text, or "Image" when blank', () => {
    expect(formatImagePlaceholder('logo')).toBe('logo');
    expect(formatImagePlaceholder('')).toBe('Image');
    expect(formatImagePlaceholder('   ')).toBe('Image');
  });
});

describe('formatTreeAction', () => {
  it('labels the buttons above the tree', () => {
    expect(formatTreeAction('expand-all')).toBe('Expand all');
    expect(formatTreeAction('collapse-all')).toBe('Collapse all');
  });
});

describe('formatTreeFilter', () => {
  it('labels the filter box and its no-match message', () => {
    expect(formatTreeFilter('placeholder')).toBe('Filter');
    expect(formatTreeFilter('label')).toBe('Filter files');
    expect(formatTreeFilter('no-match')).toBe('No files match.');
  });
});

describe('formatDetailLabel', () => {
  it('names the rows of the file details', () => {
    expect(formatDetailLabel('size')).toBe('Size');
    expect(formatDetailLabel('type')).toBe('Type');
    expect(formatDetailLabel('modified')).toBe('Modified');
    expect(formatDetailLabel('lines')).toBe('Lines');
    expect(formatDetailLabel('words')).toBe('Words');
    expect(formatDetailLabel('reading-time')).toBe('Reading time');
    expect(formatDetailLabel('dimensions')).toBe('Dimensions');
  });
});

describe('formatDimensions', () => {
  it('shows width × height in pixels', () => {
    expect(formatDimensions({ width: 640, height: 480 })).toBe('640 × 480 px');
  });

  it('says Unknown when the size could not be read', () => {
    expect(formatDimensions(null)).toBe('Unknown');
  });
});

describe('formatImageText', () => {
  it('gives the loading message, EXIF heading and no-EXIF message', () => {
    expect(formatImageText('loading')).toBe('Loading image…');
    expect(formatImageText('exif-title')).toBe('EXIF');
    expect(formatImageText('no-exif')).toBe('No EXIF data.');
  });
});

describe('CHOOSE_FOLDER_LABEL', () => {
  it('labels the folder button', () => {
    expect(CHOOSE_FOLDER_LABEL).toBe('Choose folder');
  });
});
