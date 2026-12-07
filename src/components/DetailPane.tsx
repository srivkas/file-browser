import { Fragment, useEffect, useState } from 'react';
import type { DirNode, FileNode } from '../lib/tree';
import {
  fileType,
  formatBytes,
  formatDate,
  formatDetailLabel,
  formatDimensions,
  formatImageText,
  formatLineCount,
  formatReadingTime,
  formatRelativeTime,
  formatWordCount,
} from '../lib/format';
import { relativeTime } from '../lib/time';
import { isImage, readExif, readImageDimensions, type ExifRow, type ImageDimensions } from '../lib/image';
import { canCountLines, countLines } from '../lib/text';
import { readingMinutes } from '../lib/reading';
import { countWords } from '../lib/words';
import { Breadcrumb } from './Breadcrumb';
import { TextPreview } from './TextPreview';

export function DetailPane({ node, root }: { node: FileNode; root: DirNode }) {
  const { file } = node;
  return (
    <div className="details">
      <Breadcrumb path={node.path} />
      <h2 className="details-title">{file.name}</h2>
      <dl className="props">
        <dt>{formatDetailLabel('size')}</dt>
        <dd>{formatBytes(file.size)}</dd>
        <dt>{formatDetailLabel('type')}</dt>
        <dd>{fileType(file)}</dd>
        <dt>{formatDetailLabel('modified')}</dt>
        {/* key re-reads "now" when the selection changes */}
        <ModifiedDate key={node.path} timestamp={file.lastModified} />
        {/* key resets the counts when the selection changes */}
        {canCountLines(file) && <TextCounts key={node.path} file={file} />}
      </dl>
      {/* key drops a stale read when the selection changes; suffixed so it differs from ImageDetails' key */}
      <TextPreview key={`${node.path}#text`} file={file} root={root} filePath={node.path} />
      {/* key resets image state when the selection changes */}
      {isImage(file) && <ImageDetails key={node.path} file={file} />}
    </div>
  );
}

function ModifiedDate({ timestamp }: { timestamp: number }) {
  // Captured once per file; the text doesn't update while the pane stays open.
  const [now] = useState(Date.now);
  return (
    <dd>
      {formatDate(timestamp)} <span className="muted">({formatRelativeTime(relativeTime(timestamp, now))})</span>
    </dd>
  );
}

function TextCounts({ file }: { file: File }) {
  const [counts, setCounts] = useState<{ lines: number; words: number } | null>(null);

  useEffect(() => {
    let cancelled = false;
    file.text().then(
      (text) => {
        if (!cancelled) setCounts({ lines: countLines(text), words: countWords(text) });
      },
      () => {},
    );
    return () => {
      cancelled = true;
    };
  }, [file]);

  // The rows appear once the counts are ready; unreadable files show no rows.
  if (counts === null) return null;
  return (
    <>
      <dt>{formatDetailLabel('lines')}</dt>
      <dd>{formatLineCount(counts.lines)}</dd>
      <dt>{formatDetailLabel('words')}</dt>
      <dd>{formatWordCount(counts.words)}</dd>
      <dt>{formatDetailLabel('reading-time')}</dt>
      <dd className="reading-time">{formatReadingTime(readingMinutes(counts.words))}</dd>
    </>
  );
}

interface ImageInfo {
  url: string;
  dimensions: ImageDimensions | null;
  exif: ExifRow[];
}

function ImageDetails({ file }: { file: File }) {
  const [info, setInfo] = useState<ImageInfo | null>(null);

  useEffect(() => {
    let cancelled = false;
    const url = URL.createObjectURL(file);
    Promise.all([readImageDimensions(url).catch(() => null), readExif(file)]).then(([dimensions, exif]) => {
      if (!cancelled) setInfo({ url, dimensions, exif });
    });
    return () => {
      cancelled = true;
      URL.revokeObjectURL(url);
    };
  }, [file]);

  if (!info) return <p className="muted">{formatImageText('loading')}</p>;

  return (
    <>
      <img className="preview" src={info.url} alt={file.name} />
      <dl className="props">
        <dt>{formatDetailLabel('dimensions')}</dt>
        <dd>{formatDimensions(info.dimensions)}</dd>
      </dl>
      <h3 className="section-title">{formatImageText('exif-title')}</h3>
      {info.exif.length > 0 ? (
        <dl className="props">
          {info.exif.map(([label, value]) => (
            <Fragment key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </Fragment>
          ))}
        </dl>
      ) : (
        <p className="muted">{formatImageText('no-exif')}</p>
      )}
    </>
  );
}
