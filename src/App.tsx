/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import JSZip from 'jszip';
import { CheckCircle2, Download, AlertTriangle, Upload } from 'lucide-react';
import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  BOSS_XANH_SPAWN_EGG_TEXTURE_PATH,
  BOSS_XANH_TEXTURE_PATH,
  CASTLE_MARKER_TEXTURE_PATH,
  CU_BLUE_TEXTURE_PATH,
  CU_RED_TEXTURE_PATH,
  DOLLAR_TEXTURE_PATH,
  LUFFY_TEXTURE_PATH,
  SWORD_SPRITES,
  SwordSpriteSpec,
  TEXT_FILES,
  canvasToPngBytes,
  drawBossXanhOnCanvas,
  drawBossXanhSpawnEggOnCanvas,
  drawCuBlueOnCanvas,
  drawCuRedOnCanvas,
  drawDollarSpriteOnCanvas,
  drawLuffySkinOnCanvas,
  drawSwordSpriteOnCanvas,
  drawTransparentMarkerOnCanvas,
} from './addonData';

interface CheckedFile {
  path: string;
  bytes: number;
}

type TextureMap = Record<SwordSpriteSpec['id'], Uint8Array | null>;

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const luffyCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const luffyFileInputRef = useRef<HTMLInputElement | null>(null);
  const dollarCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const dollarFileInputRef = useRef<HTMLInputElement | null>(null);
  const cuBlueCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cuBlueFileInputRef = useRef<HTMLInputElement | null>(null);
  const cuRedCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cuRedFileInputRef = useRef<HTMLInputElement | null>(null);
  const bossXanhCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const bossXanhFileInputRef = useRef<HTMLInputElement | null>(null);
  const bossXanhSpawnEggCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [selectedId, setSelectedId] = useState<SwordSpriteSpec['id']>('kiem_lua');
  const [textures, setTextures] = useState<TextureMap>({
    kiem_lua: null,
    kiem_bang: null,
    katana: null,
    yoru: null,
    florentino: null,
    saber: null,
  });
  const [luffyTexture, setLuffyTexture] = useState<Uint8Array | null>(null);
  const [dollarTexture, setDollarTexture] = useState<Uint8Array | null>(null);
  const [cuBlueTexture, setCuBlueTexture] = useState<Uint8Array | null>(null);
  const [cuRedTexture, setCuRedTexture] = useState<Uint8Array | null>(null);
  const [bossXanhTexture, setBossXanhTexture] = useState<Uint8Array | null>(null);
  const [bossXanhSpawnEggTexture, setBossXanhSpawnEggTexture] = useState<Uint8Array | null>(null);
  const [castleMarkerTexture, setCastleMarkerTexture] = useState<Uint8Array | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadDone, setDownloadDone] = useState(false);

  const selectedSprite = useMemo(
    () => SWORD_SPRITES.find((s) => s.id === selectedId) ?? SWORD_SPRITES[0],
    [selectedId]
  );

  // Tạo PNG 16x16 cho cả 4 thanh kiếm khi khởi tạo
  useEffect(() => {
    let cancelled = false;

    async function initAllSprites() {
      const next: Partial<TextureMap> = {};
      for (const sprite of SWORD_SPRITES) {
        const offscreen = document.createElement('canvas');
        drawSwordSpriteOnCanvas(offscreen, sprite);
        try {
          next[sprite.id] = await canvasToPngBytes(offscreen);
        } catch {
          next[sprite.id] = new Uint8Array(0);
        }
      }
      const luffyCanvas = document.createElement('canvas');
      drawLuffySkinOnCanvas(luffyCanvas);
      let luffyBytes: Uint8Array;
      try {
        luffyBytes = await canvasToPngBytes(luffyCanvas);
      } catch {
        luffyBytes = new Uint8Array(0);
      }

      const dollarCanvas = document.createElement('canvas');
      drawDollarSpriteOnCanvas(dollarCanvas);
      let dollarBytes: Uint8Array;
      try {
        dollarBytes = await canvasToPngBytes(dollarCanvas);
      } catch {
        dollarBytes = new Uint8Array(0);
      }

      const cuBlueCanvas = document.createElement('canvas');
      drawCuBlueOnCanvas(cuBlueCanvas);
      let cuBlueBytes: Uint8Array;
      try {
        cuBlueBytes = await canvasToPngBytes(cuBlueCanvas);
      } catch {
        cuBlueBytes = new Uint8Array(0);
      }

      const cuRedCanvas = document.createElement('canvas');
      drawCuRedOnCanvas(cuRedCanvas);
      let cuRedBytes: Uint8Array;
      try {
        cuRedBytes = await canvasToPngBytes(cuRedCanvas);
      } catch {
        cuRedBytes = new Uint8Array(0);
      }

      const bossXanhCanvas = document.createElement('canvas');
      drawBossXanhOnCanvas(bossXanhCanvas);
      let bossXanhBytes: Uint8Array;
      try {
        bossXanhBytes = await canvasToPngBytes(bossXanhCanvas);
      } catch {
        bossXanhBytes = new Uint8Array(0);
      }

      const bossXanhSpawnEggCanvas = document.createElement('canvas');
      drawBossXanhSpawnEggOnCanvas(bossXanhSpawnEggCanvas);
      let bossXanhSpawnEggBytes: Uint8Array;
      try {
        bossXanhSpawnEggBytes = await canvasToPngBytes(bossXanhSpawnEggCanvas);
      } catch {
        bossXanhSpawnEggBytes = new Uint8Array(0);
      }

      const markerCanvas = document.createElement('canvas');
      drawTransparentMarkerOnCanvas(markerCanvas);
      let markerBytes: Uint8Array;
      try {
        markerBytes = await canvasToPngBytes(markerCanvas);
      } catch {
        markerBytes = new Uint8Array(0);
      }

      if (!cancelled) {
        setTextures((prev) => ({
          kiem_lua: prev.kiem_lua ?? next.kiem_lua ?? new Uint8Array(0),
          kiem_bang: prev.kiem_bang ?? next.kiem_bang ?? new Uint8Array(0),
          katana: prev.katana ?? next.katana ?? new Uint8Array(0),
          yoru: prev.yoru ?? next.yoru ?? new Uint8Array(0),
          florentino: prev.florentino ?? next.florentino ?? new Uint8Array(0),
          saber: prev.saber ?? next.saber ?? new Uint8Array(0),
        }));
        setLuffyTexture((prev) => prev ?? luffyBytes);
        setDollarTexture((prev) => prev ?? dollarBytes);
        setCuBlueTexture((prev) => prev ?? cuBlueBytes);
        setCuRedTexture((prev) => prev ?? cuRedBytes);
        setBossXanhTexture((prev) => prev ?? bossXanhBytes);
        setBossXanhSpawnEggTexture((prev) => prev ?? bossXanhSpawnEggBytes);
        setCastleMarkerTexture((prev) => prev ?? markerBytes);
      }
    }

    initAllSprites();
    return () => {
      cancelled = true;
    };
  }, []);

  // Vẽ lại canvas xem trước khi đổi kiếm hoặc sau khi thay ảnh
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const bytes = textures[selectedSprite.id];

    if (!bytes) {
      drawSwordSpriteOnCanvas(canvas, selectedSprite);
      return;
    }

    if (bytes.byteLength === 0) {
      canvas.width = 16;
      canvas.height = 16;
      canvas.getContext('2d')?.clearRect(0, 0, 16, 16);
      return;
    }

    const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'image/png' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, 16, 16);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0, 16, 16);
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }, [selectedSprite, textures]);

  // Vẽ lại canvas xem trước ảnh da Luffy 64x64
  useEffect(() => {
    const canvas = luffyCanvasRef.current;
    if (!canvas) return;

    if (!luffyTexture) {
      drawLuffySkinOnCanvas(canvas);
      return;
    }

    if (luffyTexture.byteLength === 0) {
      canvas.width = 64;
      canvas.height = 64;
      canvas.getContext('2d')?.clearRect(0, 0, 64, 64);
      return;
    }

    const blob = new Blob([luffyTexture.buffer as ArrayBuffer], { type: 'image/png' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, 64, 64);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0, 64, 64);
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }, [luffyTexture]);

  // Vẽ lại canvas xem trước ảnh Đô la 16x16
  useEffect(() => {
    const canvas = dollarCanvasRef.current;
    if (!canvas) return;

    if (!dollarTexture) {
      drawDollarSpriteOnCanvas(canvas);
      return;
    }

    if (dollarTexture.byteLength === 0) {
      canvas.width = 16;
      canvas.height = 16;
      canvas.getContext('2d')?.clearRect(0, 0, 16, 16);
      return;
    }

    const blob = new Blob([dollarTexture.buffer as ArrayBuffer], { type: 'image/png' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, 16, 16);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0, 16, 16);
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }, [dollarTexture]);

  // Vẽ lại canvas xem trước ảnh Cu Blue 64x64
  useEffect(() => {
    const canvas = cuBlueCanvasRef.current;
    if (!canvas) return;

    if (!cuBlueTexture) {
      drawCuBlueOnCanvas(canvas);
      return;
    }

    if (cuBlueTexture.byteLength === 0) {
      canvas.width = 64;
      canvas.height = 64;
      canvas.getContext('2d')?.clearRect(0, 0, 64, 64);
      return;
    }

    const blob = new Blob([cuBlueTexture.buffer as ArrayBuffer], { type: 'image/png' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, 64, 64);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0, 64, 64);
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }, [cuBlueTexture]);

  // Vẽ lại canvas xem trước ảnh Cu Red 64x64
  useEffect(() => {
    const canvas = cuRedCanvasRef.current;
    if (!canvas) return;

    if (!cuRedTexture) {
      drawCuRedOnCanvas(canvas);
      return;
    }

    if (cuRedTexture.byteLength === 0) {
      canvas.width = 64;
      canvas.height = 64;
      canvas.getContext('2d')?.clearRect(0, 0, 64, 64);
      return;
    }

    const blob = new Blob([cuRedTexture.buffer as ArrayBuffer], { type: 'image/png' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, 64, 64);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0, 64, 64);
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }, [cuRedTexture]);

  // Vẽ lại canvas xem trước ảnh Boss Xanh 128x128
  useEffect(() => {
    const canvas = bossXanhCanvasRef.current;
    if (!canvas) return;

    if (!bossXanhTexture) {
      drawBossXanhOnCanvas(canvas);
      return;
    }

    if (bossXanhTexture.byteLength === 0) {
      canvas.width = 128;
      canvas.height = 128;
      canvas.getContext('2d')?.clearRect(0, 0, 128, 128);
      return;
    }

    const blob = new Blob([bossXanhTexture.buffer as ArrayBuffer], { type: 'image/png' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, 128, 128);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0, 128, 128);
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }, [bossXanhTexture]);

  // Vẽ lại canvas xem trước icon Trứng gọi Boss Xanh 16x16
  useEffect(() => {
    const canvas = bossXanhSpawnEggCanvasRef.current;
    if (!canvas) return;
    drawBossXanhSpawnEggOnCanvas(canvas);
  }, [bossXanhSpawnEggTexture]);

  const checkedFiles: CheckedFile[] = useMemo(() => {
    const encoder = new TextEncoder();
    const textEntries = TEXT_FILES.map((file) => ({
      path: file.path,
      bytes: encoder.encode(file.content).length,
    }));

    const textureEntries = SWORD_SPRITES.map((sprite) => ({
      path: sprite.texturePath,
      bytes: textures[sprite.id]?.byteLength ?? 0,
    }));

    return [
      ...textEntries,
      ...textureEntries,
      {
        path: DOLLAR_TEXTURE_PATH,
        bytes: dollarTexture?.byteLength ?? 0,
      },
      {
        path: LUFFY_TEXTURE_PATH,
        bytes: luffyTexture?.byteLength ?? 0,
      },
      {
        path: CU_BLUE_TEXTURE_PATH,
        bytes: cuBlueTexture?.byteLength ?? 0,
      },
      {
        path: CU_RED_TEXTURE_PATH,
        bytes: cuRedTexture?.byteLength ?? 0,
      },
      {
        path: BOSS_XANH_TEXTURE_PATH,
        bytes: bossXanhTexture?.byteLength ?? 0,
      },
      {
        path: BOSS_XANH_SPAWN_EGG_TEXTURE_PATH,
        bytes: bossXanhSpawnEggTexture?.byteLength ?? 0,
      },
      {
        path: CASTLE_MARKER_TEXTURE_PATH,
        bytes: castleMarkerTexture?.byteLength ?? 0,
      },
    ];
  }, [
    textures,
    dollarTexture,
    luffyTexture,
    cuBlueTexture,
    cuRedTexture,
    bossXanhTexture,
    bossXanhSpawnEggTexture,
    castleMarkerTexture,
  ]);

  const hasEmptyFile = useMemo(
    () =>
      SWORD_SPRITES.some((s) => textures[s.id] === null) ||
      dollarTexture === null ||
      luffyTexture === null ||
      cuBlueTexture === null ||
      cuRedTexture === null ||
      bossXanhTexture === null ||
      bossXanhSpawnEggTexture === null ||
      castleMarkerTexture === null ||
      checkedFiles.some((file) => file.bytes === 0),
    [
      checkedFiles,
      textures,
      dollarTexture,
      luffyTexture,
      cuBlueTexture,
      cuRedTexture,
      bossXanhTexture,
      bossXanhSpawnEggTexture,
      castleMarkerTexture,
    ]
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
      setTextures((prev) => ({
        ...prev,
        [selectedSprite.id]: new Uint8Array(0),
      }));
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

      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, 16, 16);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, 16, 16);

      let nextBytes: Uint8Array;
      if (
        img.width === 16 &&
        img.height === 16 &&
        (file.type === 'image/png' || file.name.toLowerCase().endsWith('.png'))
      ) {
        nextBytes = new Uint8Array(await file.arrayBuffer());
      } else {
        nextBytes = await canvasToPngBytes(canvas);
      }

      setTextures((prev) => ({
        ...prev,
        [selectedSprite.id]: nextBytes,
      }));
    } catch {
      // Giữ nguyên ảnh hiện tại nếu file chọn không hợp lệ
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  };

  const handleSelectLuffyImageClick = () => {
    luffyFileInputRef.current?.click();
  };

  const handleLuffyFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setDownloadDone(false);

    if (file.size === 0) {
      setLuffyTexture(new Uint8Array(0));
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

      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, 64, 64);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, 64, 64);

      let nextBytes: Uint8Array;
      if (
        img.width === 64 &&
        img.height === 64 &&
        (file.type === 'image/png' || file.name.toLowerCase().endsWith('.png'))
      ) {
        nextBytes = new Uint8Array(await file.arrayBuffer());
      } else {
        nextBytes = await canvasToPngBytes(canvas);
      }

      setLuffyTexture(nextBytes);
    } catch {
      // Giữ nguyên ảnh hiện tại nếu file chọn không hợp lệ
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  };

  const handleSelectDollarImageClick = () => {
    dollarFileInputRef.current?.click();
  };

  const handleDollarFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setDownloadDone(false);

    if (file.size === 0) {
      setDollarTexture(new Uint8Array(0));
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

      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, 16, 16);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, 16, 16);

      let nextBytes: Uint8Array;
      if (
        img.width === 16 &&
        img.height === 16 &&
        (file.type === 'image/png' || file.name.toLowerCase().endsWith('.png'))
      ) {
        nextBytes = new Uint8Array(await file.arrayBuffer());
      } else {
        nextBytes = await canvasToPngBytes(canvas);
      }

      setDollarTexture(nextBytes);
    } catch {
      // Giữ nguyên ảnh hiện tại nếu file chọn không hợp lệ
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  };

  const handleSelectCuBlueImageClick = () => {
    cuBlueFileInputRef.current?.click();
  };

  const handleSelectCuRedImageClick = () => {
    cuRedFileInputRef.current?.click();
  };

  const handleGolemFileChange = async (
    event: ChangeEvent<HTMLInputElement>,
    setTexture: (next: Uint8Array) => void
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setDownloadDone(false);

    if (file.size === 0) {
      setTexture(new Uint8Array(0));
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

      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, 64, 64);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, 64, 64);

      let nextBytes: Uint8Array;
      if (
        img.width === 64 &&
        img.height === 64 &&
        (file.type === 'image/png' || file.name.toLowerCase().endsWith('.png'))
      ) {
        nextBytes = new Uint8Array(await file.arrayBuffer());
      } else {
        nextBytes = await canvasToPngBytes(canvas);
      }

      setTexture(nextBytes);
    } catch {
      // Giữ nguyên ảnh hiện tại nếu file chọn không hợp lệ
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  };

  const handleSelectBossXanhImageClick = () => {
    bossXanhFileInputRef.current?.click();
  };

  const handleBossXanhFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setDownloadDone(false);

    if (file.size === 0) {
      setBossXanhTexture(new Uint8Array(0));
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

      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, 128, 128);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, 128, 128);

      let nextBytes: Uint8Array;
      if (
        img.width === 128 &&
        img.height === 128 &&
        (file.type === 'image/png' || file.name.toLowerCase().endsWith('.png'))
      ) {
        nextBytes = new Uint8Array(await file.arrayBuffer());
      } else {
        nextBytes = await canvasToPngBytes(canvas);
      }

      setBossXanhTexture(nextBytes);
    } catch {
      // Giữ nguyên ảnh hiện tại nếu file chọn không hợp lệ
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  };

  const handleDownloadAddon = async () => {
    if (isDownloading || hasEmptyFile) return;

    setIsDownloading(true);
    try {
      const zip = new JSZip();

      for (const file of TEXT_FILES) {
        zip.file(file.path, file.content);
      }
      for (const sprite of SWORD_SPRITES) {
        const bytes = textures[sprite.id];
        if (bytes) {
          zip.file(sprite.texturePath, bytes);
        }
      }
      if (dollarTexture) {
        zip.file(DOLLAR_TEXTURE_PATH, dollarTexture);
      }
      if (luffyTexture) {
        zip.file(LUFFY_TEXTURE_PATH, luffyTexture);
      }
      if (cuBlueTexture) {
        zip.file(CU_BLUE_TEXTURE_PATH, cuBlueTexture);
      }
      if (cuRedTexture) {
        zip.file(CU_RED_TEXTURE_PATH, cuRedTexture);
      }
      if (bossXanhTexture) {
        zip.file(BOSS_XANH_TEXTURE_PATH, bossXanhTexture);
      }
      if (bossXanhSpawnEggTexture) {
        zip.file(BOSS_XANH_SPAWN_EGG_TEXTURE_PATH, bossXanhSpawnEggTexture);
      }
      if (castleMarkerTexture) {
        zip.file(CASTLE_MARKER_TEXTURE_PATH, castleMarkerTexture);
      }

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
            Minecraft Bedrock · 6 Thanh Kiếm (kèm Saber), NPC Luffy, Cu Blue/Red & Lâu Đài + Boss Xanh (BP + RP)
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Cột trái: Ảnh 5 thanh kiếm 16x16 & Ảnh da Luffy 64x64 */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <section className="rounded-2xl border border-[#232834] bg-[#161922] p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-white">Ảnh kiếm</h2>
              <p className="mt-1 font-mono text-xs text-[#94A3B8] break-all">
                {selectedSprite.texturePath} · 16×16 px
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {SWORD_SPRITES.map((sprite) => {
                  const isSelected = sprite.id === selectedSprite.id;
                  return (
                    <button
                      key={sprite.id}
                      type="button"
                      onClick={() => setSelectedId(sprite.id)}
                      className={`min-h-[44px] rounded-xl border px-3 py-2 text-sm font-semibold transition-colors whitespace-nowrap truncate ${
                        isSelected
                          ? 'border-orange-500/70 bg-[#252B3B] text-white'
                          : 'border-[#262C3A] bg-[#11141B] text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {sprite.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex justify-center">
                <div className="alpha-checkerboard flex h-40 w-40 items-center justify-center rounded-2xl border border-[#2C3344] p-3">
                  <canvas
                    ref={canvasRef}
                    width={16}
                    height={16}
                    aria-label={`Ảnh ${selectedSprite.label} 16x16 pixel`}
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

            <section className="rounded-2xl border border-[#232834] bg-[#161922] p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-white">Ảnh Đô la</h2>
              <p className="mt-1 font-mono text-xs text-[#94A3B8] break-all">
                {DOLLAR_TEXTURE_PATH} · 16×16 px
              </p>

              <div className="mt-5 flex justify-center">
                <div className="alpha-checkerboard flex h-40 w-40 items-center justify-center rounded-2xl border border-[#2C3344] p-3">
                  <canvas
                    ref={dollarCanvasRef}
                    width={16}
                    height={16}
                    aria-label="Ảnh Đô la 16x16 pixel"
                    className="pixelated h-32 w-32"
                  />
                </div>
              </div>

              <input
                ref={dollarFileInputRef}
                type="file"
                accept="image/png,.png"
                onChange={handleDollarFileChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={handleSelectDollarImageClick}
                className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#32394A] bg-[#202533] px-4 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#282F40] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
              >
                <Upload className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Chọn ảnh PNG 16x16 thay thế</span>
              </button>
            </section>

            <section className="rounded-2xl border border-[#232834] bg-[#161922] p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-white">Ảnh da NPC Luffy</h2>
              <p className="mt-1 font-mono text-xs text-[#94A3B8] break-all">
                {LUFFY_TEXTURE_PATH} · 64×64 px
              </p>

              <div className="mt-5 flex justify-center">
                <div className="alpha-checkerboard flex h-40 w-40 items-center justify-center rounded-2xl border border-[#2C3344] p-3">
                  <canvas
                    ref={luffyCanvasRef}
                    width={64}
                    height={64}
                    aria-label="Ảnh da Luffy 64x64 pixel"
                    className="pixelated h-32 w-32"
                  />
                </div>
              </div>

              <input
                ref={luffyFileInputRef}
                type="file"
                accept="image/png,.png"
                onChange={handleLuffyFileChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={handleSelectLuffyImageClick}
                className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#32394A] bg-[#202533] px-4 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#282F40] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
              >
                <Upload className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Chọn ảnh PNG 64x64 thay thế</span>
              </button>
            </section>

            <section className="rounded-2xl border border-[#232834] bg-[#161922] p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-white">Ảnh Cu Blue</h2>
              <p className="mt-1 font-mono text-xs text-[#94A3B8] break-all">
                {CU_BLUE_TEXTURE_PATH} · 64×64 px
              </p>

              <div className="mt-5 flex justify-center">
                <div className="alpha-checkerboard flex h-40 w-40 items-center justify-center rounded-2xl border border-[#2C3344] p-3">
                  <canvas
                    ref={cuBlueCanvasRef}
                    width={64}
                    height={64}
                    aria-label="Ảnh Cu Blue 64x64 pixel"
                    className="pixelated h-32 w-32"
                  />
                </div>
              </div>

              <input
                ref={cuBlueFileInputRef}
                type="file"
                accept="image/png,.png"
                onChange={(e) => handleGolemFileChange(e, setCuBlueTexture)}
                className="hidden"
              />

              <button
                type="button"
                onClick={handleSelectCuBlueImageClick}
                className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#32394A] bg-[#202533] px-4 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#282F40] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
              >
                <Upload className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Chọn ảnh PNG 64x64 thay thế</span>
              </button>
            </section>

            <section className="rounded-2xl border border-[#232834] bg-[#161922] p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-white">Ảnh Cu Red</h2>
              <p className="mt-1 font-mono text-xs text-[#94A3B8] break-all">
                {CU_RED_TEXTURE_PATH} · 64×64 px
              </p>

              <div className="mt-5 flex justify-center">
                <div className="alpha-checkerboard flex h-40 w-40 items-center justify-center rounded-2xl border border-[#2C3344] p-3">
                  <canvas
                    ref={cuRedCanvasRef}
                    width={64}
                    height={64}
                    aria-label="Ảnh Cu Red 64x64 pixel"
                    className="pixelated h-32 w-32"
                  />
                </div>
              </div>

              <input
                ref={cuRedFileInputRef}
                type="file"
                accept="image/png,.png"
                onChange={(e) => handleGolemFileChange(e, setCuRedTexture)}
                className="hidden"
              />

              <button
                type="button"
                onClick={handleSelectCuRedImageClick}
                className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#32394A] bg-[#202533] px-4 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#282F40] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
              >
                <Upload className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Chọn ảnh PNG 64x64 thay thế</span>
              </button>
            </section>

            <section className="rounded-2xl border border-[#232834] bg-[#161922] p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-white">Ảnh Boss Xanh</h2>
              <p className="mt-1 font-mono text-xs text-[#94A3B8] break-all">
                {BOSS_XANH_TEXTURE_PATH} · 128×128 px
              </p>

              <div className="mt-5 flex items-center justify-center gap-4">
                <div className="alpha-checkerboard flex h-40 w-40 items-center justify-center rounded-2xl border border-[#2C3344] p-3">
                  <canvas
                    ref={bossXanhCanvasRef}
                    width={128}
                    height={128}
                    aria-label="Ảnh Boss Xanh 128x128 pixel"
                    className="pixelated h-32 w-32"
                  />
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <div className="alpha-checkerboard flex h-20 w-20 items-center justify-center rounded-xl border border-[#2C3344] p-2">
                    <canvas
                      ref={bossXanhSpawnEggCanvasRef}
                      width={16}
                      height={16}
                      aria-label="Icon Trứng gọi Boss Xanh 16x16 pixel"
                      className="pixelated h-14 w-14"
                    />
                  </div>
                  <span className="font-mono text-[11px] text-[#94A3B8]">
                    Trứng 16×16
                  </span>
                </div>
              </div>

              <input
                ref={bossXanhFileInputRef}
                type="file"
                accept="image/png,.png"
                onChange={handleBossXanhFileChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={handleSelectBossXanhImageClick}
                className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#32394A] bg-[#202533] px-4 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#282F40] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
              >
                <Upload className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Chọn ảnh PNG 128x128 thay thế</span>
              </button>
            </section>
          </div>

          {/* Cột phải: Kiểm tra tệp trước khi tải & Nút tải */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <section className="rounded-2xl border border-[#232834] bg-[#161922] p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-white">
                Kiểm tra tệp trước khi tải
              </h2>

              <ul className="mt-4 max-h-[380px] divide-y divide-[#232834] overflow-y-auto rounded-xl border border-[#232834] bg-[#11141B]">
                {checkedFiles.map((file) => {
                  const isEmpty = file.bytes === 0;
                  return (
                    <li
                      key={file.path}
                      className={`flex items-center justify-between gap-3 px-4 py-3 ${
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

            <section className="rounded-2xl border border-[#232834] bg-[#161922] p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-white">
                Hướng dẫn kiểm tra trên điện thoại
              </h2>
              <ol className="mt-3 space-y-2 text-sm leading-relaxed text-[#CBD5E1] list-decimal list-inside">
                <li>
                  Tải <span className="font-mono text-white">KiemDauTien.mcaddon</span>, mở bằng Minecraft Bedrock (Android), bật cả Behavior Pack + Resource Pack và bật <span className="font-semibold text-white">Beta APIs</span>.
                </li>
                <li>
                  Gọi Luffy bằng Trứng gọi Luffy và chạm nút <span className="font-semibold text-white">Nói chuyện</span> khi Luffy Thân thiện → hệ thống giao ngẫu nhiên 1 nhiệm vụ (<span className="font-semibold text-white">Thu thập</span> hoặc <span className="font-semibold text-white">Săn quái</span>) kèm độ hiếm và phần thưởng Đô la ($).
                </li>
                <li>
                  Với nhiệm vụ Thu thập: thử xác nhận khi chưa đủ đồ (phải báo thiếu và không trừ đồ), rồi kiếm đủ đồ và xác nhận lại để bị trừ đúng số lượng và nhận Đô la. Với nhiệm vụ Săn quái: hạ đúng loại quái để thấy tiến độ tăng dần, rồi quay lại xác nhận nhận thưởng.
                </li>
                <li>
                  Thử thoát thế giới rồi vào lại giữa lúc đang làm dở nhiệm vụ hoặc đang có Đô la → tiến độ, số nhiệm vụ đã xong và số dư Đô la vẫn giữ nguyên.
                </li>
                <li>
                  Hoàn thành đủ <span className="font-semibold text-white">5 nhiệm vụ bất kỳ</span> với cùng Luffy đó → lần nói chuyện tiếp theo tự động mở Cửa Hàng Luffy (gồm 6 món theo trọng số và giao dịch bằng số Đô la đã kiếm được).
                </li>
                <li>
                  Thử gọi <span className="font-semibold text-white">Cu Blue</span> và <span className="font-semibold text-white">Cu Red</span> bằng trứng spawn trong Sáng tạo: đánh thử để kiểm tra phản công, kết liễu để nhận Bùa Xanh (-30% hồi chiêu skill kiếm trong 300 giây, giữ thời gian khi thoát/vào lại) và Bùa Đỏ (+6 tim, Hồi phục I 30 giây, Sức mạnh I 60 giây). Chết sẽ mất hết bùa.
                </li>
                <li>
                  Thử <span className="font-semibold text-white">Trứng Lâu Đài</span> ở Overworld (nếu dùng ở Nether/End sẽ báo lỗi và tự hủy). Vào Đại sảnh, đặt 3 khối Ngọc lục bảo hàng ngang + 1 Ngọc lục bảo trên khối giữa + 1 Beacon trên cùng ngay trên sàn 5×5 Chiseled Stone Bricks để triệu hồi <span className="font-semibold text-white">Boss Xanh</span>. Hạ Boss Xanh để nhận đúng 1 kiếm <span className="font-semibold text-white">Saber</span> và test 2 kỹ năng: đứng chạm giữ (Bá Vương Khí) và ngồi chạm giữ (Đỡ Đòn).
                </li>
              </ol>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
