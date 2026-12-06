/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import JSZip from 'jszip';
import { CheckCircle2, Download, AlertTriangle, Upload } from 'lucide-react';
import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  TEXT_FILES,
  TEXTURE_PATH,
  canvasToPngBytes,
  drawDefaultSwordOnCanvas,
} from './addonData';

interface CheckedFile {
  path: string;
  bytes: number;
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [pngBytes, setPngBytes] = useState<Uint8Array | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadDone, setDownloadDone] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawDefaultSwordOnCanvas(canvas);
    canvasToPngBytes(canvas)
      .then((bytes) => setPngBytes(bytes))
      .catch(() => setPngBytes(new Uint8Array(0)));
  }, []);

  const checkedFiles: CheckedFile[] = useMemo(() => {
    const encoder = new TextEncoder();
    const jsonEntries = TEXT_FILES.map((file) => ({
      path: file.path,
      bytes: encoder.encode(file.content).length,
    }));

    return [
      ...jsonEntries,
      {
        path: TEXTURE_PATH,
        bytes: pngBytes ? pngBytes.byteLength : 0,
      },
    ];
  }, [pngBytes]);

  const hasEmptyFile = useMemo(
    () => pngBytes === null || checkedFiles.some((file) => file.bytes === 0),
    [checkedFiles, pngBytes]
  );

  const handleSelectImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setDownloadDone(false);

    if (file.size === 0) {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx?.clearRect(0, 0, 16, 16);
      }
      setPngBytes(new Uint8Array(0));
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Không đọc được ảnh PNG.'));
        image.src = objectUrl;
      });

      const canvas = canvasRef.current;
      if (!canvas) return;

      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, 16, 16);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, 16, 16);

      if (
        img.width === 16 &&
        img.height === 16 &&
        (file.type === 'image/png' || file.name.toLowerCase().endsWith('.png'))
      ) {
        const rawBytes = new Uint8Array(await file.arrayBuffer());
        setPngBytes(rawBytes);
      } else {
        const convertedBytes = await canvasToPngBytes(canvas);
        setPngBytes(convertedBytes);
      }
    } catch {
      // Keep current texture if invalid image was chosen
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  };

  const handleDownloadAddon = async () => {
    if (isDownloading || hasEmptyFile || !pngBytes) return;

    setIsDownloading(true);
    try {
      const zip = new JSZip();

      for (const file of TEXT_FILES) {
        zip.file(file.path, file.content);
      }
      zip.file(TEXTURE_PATH, pngBytes);

      const blob = await zip.generateAsync({
        type: 'blob',
        compression: 'DEFLATE',
        mimeType: 'application/octet-stream',
      });

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'KiemDauTien.mcaddon';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);

      window.setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 10000);

      setDownloadDone(true);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0E1015] text-[#F1F5F9]">
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:py-10">
        <header className="mb-6 border-b border-[#232834] pb-5">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
            Tạo Add-on KiemDauTien.mcaddon
          </h1>
          <p className="mt-1.5 text-sm text-[#94A3B8]">
            Minecraft Bedrock · Kiếm Lửa (BP + RP)
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Cột trái: Ảnh kiếm 16x16 */}
          <section className="rounded-2xl border border-[#232834] bg-[#161922] p-5 sm:p-6 lg:col-span-5">
            <h2 className="text-lg font-semibold text-white">Ảnh kiếm</h2>
            <p className="mt-1 font-mono text-xs text-[#94A3B8] break-all">
              {TEXTURE_PATH} · 16×16 px
            </p>

            <div className="mt-5 flex justify-center">
              <div className="alpha-checkerboard flex h-40 w-40 items-center justify-center rounded-2xl border border-[#2C3344] p-3">
                <canvas
                  ref={canvasRef}
                  width={16}
                  height={16}
                  aria-label="Ảnh kiếm lửa 16x16 pixel"
                  className="pixelated h-32 w-32"
                />
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,.png"
              onChange={handleFileChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={handleSelectImageClick}
              className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#32394A] bg-[#202533] px-4 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#282F40] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
            >
              <Upload className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Chọn ảnh PNG 16x16 thay thế</span>
            </button>
          </section>

          {/* Cột phải: Kiểm tra tệp trước khi tải & Nút tải */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <section className="rounded-2xl border border-[#232834] bg-[#161922] p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-white">
                Kiểm tra tệp trước khi tải
              </h2>

              <ul className="mt-4 divide-y divide-[#232834] rounded-xl border border-[#232834] bg-[#11141B]">
                {checkedFiles.map((file) => {
                  const isEmpty = file.bytes === 0;
                  return (
                    <li
                      key={file.path}
                      className={`flex items-center justify-between gap-3 px-4 py-3.5 ${
                        isEmpty
                          ? 'bg-red-950/60 text-red-200'
                          : 'text-[#E2E8F0]'
                      }`}
                    >
                      <span className="min-w-0 truncate font-mono text-xs sm:text-sm">
                        {file.path}
                      </span>
                      <span
                        className={`shrink-0 font-mono text-xs font-semibold tabular-nums sm:text-sm ${
                          isEmpty ? 'text-red-400' : 'text-[#94A3B8]'
                        }`}
                      >
                        {isEmpty ? '0 byte (Rỗng)' : `${file.bytes} byte`}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div
                className={`mt-4 flex items-center gap-2.5 rounded-xl border px-4 py-3.5 text-base font-bold ${
                  hasEmptyFile
                    ? 'border-red-500/60 bg-red-950/50 text-red-300'
                    : 'border-emerald-500/40 bg-emerald-950/40 text-emerald-300'
                }`}
              >
                {hasEmptyFile ? (
                  <>
                    <AlertTriangle
                      className="h-5 w-5 shrink-0 text-red-400"
                      aria-hidden="true"
                    />
                    <span>LỖI</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>ĐÃ KIỂM TRA: OK</span>
                  </>
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-[#232834] bg-[#161922] p-5 sm:p-6">
              <button
                type="button"
                onClick={handleDownloadAddon}
                disabled={isDownloading || hasEmptyFile}
                className="flex min-h-[60px] w-full items-center justify-center gap-3 rounded-xl bg-[#F97316] px-6 py-4 text-lg font-bold text-[#0E1015] shadow-lg shadow-orange-950/30 transition-all duration-150 hover:bg-[#FB923C] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-[#2A303E] disabled:text-[#64748B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300"
              >
                <Download className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span>
                  {isDownloading
                    ? 'Đang tạo tệp...'
                    : 'Tải KiemDauTien.mcaddon'}
                </span>
              </button>

              {downloadDone && (
                <p
                  role="status"
                  className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-4 py-3.5 text-center text-base font-semibold text-emerald-300"
                >
                  Đã tải xong. Hãy kiểm tra thư mục Download.
                </p>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
