import {
  IconCopy,
  IconFileText,
  IconPhoto,
  IconTrash,
  IconUpload,
  IconVideo,
} from '@tabler/icons-react';
import { useState } from 'react';

import { AppFrame, Pane } from '@/components/patterns/AppFrame';
import {
  Button,
  Chip,
  Dl,
  Field,
  type IconComponent,
  Input,
  SearchInput,
  Segmented,
  Select,
  Textarea,
  Thumb,
  Track,
} from '@/components/ui';
import { media, type MediaFile, mediaFolders, mediaSummary, world } from '@/data/demo';
import { categoryIcon, categoryTone } from '@/data/demo/catalog';
import { cx } from '@/lib/cx';
import { fmtBytes, fmtDate, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

const KIND_ICON: Record<MediaFile['kind'], IconComponent> = {
  image: IconPhoto,
  video: IconVideo,
  document: IconFileText,
};
const KINDS = [
  { value: 'all', label: 'Everything' },
  { value: 'image', label: 'Images' },
  { value: 'video', label: 'Video' },
  { value: 'document', label: 'Files' },
];
const storagePct = (world.plan.storageUsedGb / world.plan.storageTotalGb) * 100;

/** File size the way a file browser writes it. */
function fileSize(kb: number): string {
  return kb >= 1024 ? `${fmtNumber(kb / 1024, 1)} MB` : `${fmtNumber(kb)} KB`;
}

export default function Media(): React.JSX.Element {
  const [folder, setFolder] = useState('all');
  const [kind, setKind] = useState('all');
  const [q, setQ] = useState('');
  const [currentId, setCurrentId] = useState(media[0]?.id ?? '');

  const needle = q.trim().toLowerCase();
  const shown = media.filter(
    (m) =>
      (folder === 'all' || m.folder === folder) &&
      (kind === 'all' || m.kind === kind) &&
      (!needle || m.name.toLowerCase().includes(needle)),
  );
  const file = media.find((m) => m.id === currentId);

  return (
    <AppFrame
      title="Media library"
      layout="3"
      center={
        <Segmented
          options={KINDS}
          value={kind}
          onChange={setKind}
          label="Filter by type"
          size="sm"
        />
      }
      toolbar={
        <>
          <Chip tone="neutral" size="sm">
            {fmtNumber(shown.length)} of {fmtNumber(mediaSummary.files)}
          </Chip>
          <Button
            size="sm"
            variant="accent"
            icon={IconUpload}
            onClick={() => toast('The uploader opens here. Drop files anywhere on the grid.')}
          >
            Upload
          </Button>
        </>
      }
    >
      <Pane
        label="Folders"
        inset
        head={
          <SearchInput
            placeholder="Search files"
            aria-label="Search files"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        }
      >
        <nav className="tg-nav" aria-label="Folders">
          <button
            type="button"
            className={cx('tg-nav__item', folder === 'all' && 'is-active')}
            onClick={() => setFolder('all')}
            aria-current={folder === 'all' ? 'true' : undefined}
          >
            <span className="tg-nav__label">Everything</span>
            <span className="tg-nav__count">{mediaSummary.files}</span>
          </button>
          {mediaFolders.map((f) => (
            <button
              key={f.id}
              type="button"
              className={cx('tg-nav__item', folder === f.id && 'is-active')}
              onClick={() => setFolder(f.id)}
              aria-current={folder === f.id ? 'true' : undefined}
            >
              <span className="tg-nav__label">{f.name}</span>
              <span className="tg-nav__count">{f.count}</span>
            </button>
          ))}
        </nav>
        <div className="tg-th">
          <h2>Storage</h2>
        </div>
        <div className="tg-num tg-num--sm">{fmtBytes(world.plan.storageUsedGb)}</div>
        <Track value={storagePct} tone="accent" label="Storage used on the current plan" />
        <span className="tg-tiny">
          of {fmtBytes(world.plan.storageTotalGb)} on the {world.plan.name}
        </span>
        <Dl
          items={[
            { term: 'Images', detail: fmtNumber(mediaSummary.images) },
            { term: 'Video', detail: fmtNumber(mediaSummary.videos) },
            { term: 'Files', detail: fmtNumber(mediaSummary.documents) },
            { term: 'Unused', detail: fmtNumber(mediaSummary.unusedFiles) },
          ]}
        />
      </Pane>

      <Pane label="Files">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {shown.map((m) => (
            <button
              key={m.id}
              type="button"
              className={cx(
                'tg-inset tg-line-slot flex flex-col items-center gap-2 p-3 text-center',
                m.id === currentId && 'tg-line-2',
              )}
              onClick={() => setCurrentId(m.id)}
              aria-current={m.id === currentId ? 'true' : undefined}
            >
              <Thumb icon={categoryIcon(m.category)} tone={categoryTone(m.category)} size="xl" />
              <span className="tg-tiny tg-truncate w-full">{m.name}</span>
              <span className="tg-row" style={{ gap: 6, justifyContent: 'center' }}>
                <Chip tone="neutral" size="sm" icon={KIND_ICON[m.kind]}>
                  {fileSize(m.sizeKb)}
                </Chip>
                {m.usedIn === 0 && (
                  <Chip tone="warn" size="sm">
                    Unused
                  </Chip>
                )}
              </span>
            </button>
          ))}
        </div>
        {shown.length === 0 && <p className="tg-tiny">No files match that search.</p>}
      </Pane>

      <Pane label="File" inset>
        {file && (
          <>
            <Thumb
              icon={categoryIcon(file.category)}
              tone={categoryTone(file.category)}
              size="xl"
            />
            <b className="tg-truncate">{file.name}</b>
            <div className="tg-row">
              <Chip tone="neutral" size="sm" icon={KIND_ICON[file.kind]}>
                {file.kind}
              </Chip>
              {file.usedIn > 0 ? (
                <Chip tone="good" size="sm">
                  Used {fmtNumber(file.usedIn)} times
                </Chip>
              ) : (
                <Chip tone="warn" size="sm">
                  Not used yet
                </Chip>
              )}
            </div>
            <Dl
              items={[
                { term: 'Size', detail: fileSize(file.sizeKb) },
                {
                  term: 'Dimensions',
                  detail:
                    file.width > 0
                      ? `${fmtNumber(file.width)} × ${fmtNumber(file.height)}`
                      : 'Not an image',
                },
                { term: 'Added', detail: fmtDate(file.uploaded) },
                {
                  term: 'Folder',
                  detail: mediaFolders.find((f) => f.id === file.folder)?.name ?? file.folder,
                },
              ]}
            />
            <Field label="Alt text" htmlFor="md-alt" hint="Read aloud by screen readers.">
              <Textarea id="md-alt" rows={2} placeholder="Describe the picture" />
            </Field>
            <Field label="Move to" htmlFor="md-folder">
              <Select
                id="md-folder"
                defaultValue={file.folder}
                options={mediaFolders.map((f) => ({ value: f.id, label: f.name }))}
              />
            </Field>
            <Field label="Link" htmlFor="md-link">
              <Input id="md-link" readOnly value={`/media/${file.name}`} />
            </Field>
            <div className="tg-row">
              <Button
                size="sm"
                variant="soft"
                icon={IconCopy}
                onClick={() => toast({ text: 'Link copied.', tone: 'good' })}
              >
                Copy link
              </Button>
              <Button
                size="sm"
                variant="quiet"
                icon={IconTrash}
                onClick={() =>
                  toast({
                    text:
                      file.usedIn > 0
                        ? 'That file is still in use somewhere.'
                        : `${file.name} deleted.`,
                    tone: 'bad',
                  })
                }
              >
                Delete
              </Button>
            </div>
          </>
        )}
      </Pane>
    </AppFrame>
  );
}
