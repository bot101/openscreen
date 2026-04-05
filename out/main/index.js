import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { app, ipcMain, desktopCapturer, systemPreferences, shell, dialog, screen, BrowserWindow, nativeImage, session, Menu, Tray } from "electron";
const actions$2 = {
  cancel: "Cancel",
  save: "Save",
  "delete": "Delete",
  close: "Close",
  share: "Share",
  done: "Done",
  open: "Open",
  upload: "Upload",
  "export": "Export",
  file: "File",
  edit: "Edit",
  view: "View",
  window: "Window",
  quit: "Quit",
  stopRecording: "Stop Recording"
};
const playback$2 = {
  play: "Play",
  pause: "Pause",
  fullscreen: "Fullscreen",
  exitFullscreen: "Exit Fullscreen"
};
const locale$2 = {
  name: "English",
  short: "EN"
};
const commonEn = {
  actions: actions$2,
  playback: playback$2,
  locale: locale$2
};
const tutorial$2 = {
  triggerLabel: "How trimming works",
  title: "How Trimming Works",
  description: "Understanding how to cut out unwanted parts of your video.",
  explanation: "The Trim tool works by defining the segments you want to",
  explanationRemove: "remove",
  explanationCovered: "covered",
  explanationEnd: "by a red trim segment will be cut out when you export.",
  visualExample: "Visual Example",
  removed: "REMOVED",
  kept: "Kept",
  part1: "Part 1",
  part2: "Part 2",
  part3: "Part 3",
  finalVideo: "Final Video",
  step1Title: "1. Add Trim",
  step1Description: "Press T or click the scissors icon to mark a section for removal.",
  step2Title: "2. Adjust",
  step2Description: "Drag the edges of the red region to cover exactly what you want to cut out."
};
const unsavedChanges$2 = {
  title: "Unsaved Changes",
  message: "You have unsaved changes.",
  detail: "Do you want to save your project before closing?",
  saveAndClose: "Save & Close",
  discardAndClose: "Discard & Close",
  loadProject: "Load Project…",
  saveProject: "Save Project…",
  saveProjectAs: "Save Project As…"
};
const fileDialogs$2 = {
  saveGif: "Save Exported GIF",
  saveVideo: "Save Exported Video",
  selectVideo: "Select Video File",
  saveProject: "Save OpenScreen Project",
  openProject: "Open OpenScreen Project",
  gifImage: "GIF Image",
  mp4Video: "MP4 Video",
  videoFiles: "Video Files",
  openscreenProject: "OpenScreen Project",
  allFiles: "All Files"
};
const dialogsEn = {
  "export": {
    complete: "Export Complete",
    yourFormatReady: "Your {{format}} is ready",
    showInFolder: "Show in Folder",
    finalizingVideo: "Finalizing video export...",
    compilingGifProgress: "Compiling GIF... {{progress}}%",
    compilingGifWait: "Compiling GIF... This may take a while",
    takeMoment: "This may take a moment...",
    failed: "Export Failed",
    tryAgain: "Please try again",
    finalizingVideoTitle: "Finalizing Video",
    compilingGif: "Compiling GIF",
    exportingFormat: "Exporting {{format}}",
    compiling: "Compiling",
    renderingFrames: "Rendering Frames",
    processing: "Processing...",
    finalizing: "Finalizing...",
    compilingStatus: "Compiling...",
    status: "Status",
    format: "Format",
    frames: "Frames",
    cancelExport: "Cancel Export",
    savedSuccessfully: "{{format}} saved successfully!"
  },
  tutorial: tutorial$2,
  unsavedChanges: unsavedChanges$2,
  fileDialogs: fileDialogs$2
};
const actions$1 = {
  cancel: "Cancelar",
  save: "Guardar",
  "delete": "Eliminar",
  close: "Cerrar",
  share: "Compartir",
  done: "Listo",
  open: "Abrir",
  upload: "Subir",
  "export": "Exportar",
  file: "Archivo",
  edit: "Editar",
  view: "Vista",
  window: "Ventana",
  quit: "Salir",
  stopRecording: "Detener grabación"
};
const playback$1 = {
  play: "Reproducir",
  pause: "Pausar",
  fullscreen: "Pantalla completa",
  exitFullscreen: "Salir de pantalla completa"
};
const locale$1 = {
  name: "Español",
  short: "ES"
};
const commonEs = {
  actions: actions$1,
  playback: playback$1,
  locale: locale$1
};
const tutorial$1 = {
  triggerLabel: "Cómo funciona el recorte",
  title: "Cómo funciona el recorte",
  description: "Aprende a eliminar las partes no deseadas de tu video.",
  explanation: "La herramienta de recorte funciona definiendo los segmentos que deseas",
  explanationRemove: "eliminar",
  explanationCovered: "cubierto",
  explanationEnd: "por un segmento rojo de recorte será eliminado al exportar.",
  visualExample: "Ejemplo visual",
  removed: "ELIMINADO",
  kept: "Conservado",
  part1: "Parte 1",
  part2: "Parte 2",
  part3: "Parte 3",
  finalVideo: "Video final",
  step1Title: "1. Agregar recorte",
  step1Description: "Presiona T o haz clic en el ícono de tijeras para marcar una sección a eliminar.",
  step2Title: "2. Ajustar",
  step2Description: "Arrastra los bordes de la región roja para cubrir exactamente lo que deseas eliminar."
};
const unsavedChanges$1 = {
  title: "Cambios sin guardar",
  message: "Tienes cambios sin guardar.",
  detail: "¿Deseas guardar tu proyecto antes de cerrar?",
  saveAndClose: "Guardar y cerrar",
  discardAndClose: "Descartar y cerrar",
  loadProject: "Cargar proyecto…",
  saveProject: "Guardar proyecto…",
  saveProjectAs: "Guardar proyecto como…"
};
const fileDialogs$1 = {
  saveGif: "Guardar GIF exportado",
  saveVideo: "Guardar video exportado",
  selectVideo: "Seleccionar archivo de video",
  saveProject: "Guardar proyecto OpenScreen",
  openProject: "Abrir proyecto OpenScreen",
  gifImage: "Imagen GIF",
  mp4Video: "Video MP4",
  videoFiles: "Archivos de video",
  openscreenProject: "Proyecto OpenScreen",
  allFiles: "Todos los archivos"
};
const dialogsEs = {
  "export": {
    complete: "Exportación completada",
    yourFormatReady: "Tu {{format}} está listo",
    showInFolder: "Mostrar en carpeta",
    finalizingVideo: "Finalizando exportación de video...",
    compilingGifProgress: "Compilando GIF... {{progress}}%",
    compilingGifWait: "Compilando GIF... Esto puede tardar un rato",
    takeMoment: "Esto puede tardar un momento...",
    failed: "La exportación falló",
    tryAgain: "Por favor intenta de nuevo",
    finalizingVideoTitle: "Finalizando video",
    compilingGif: "Compilando GIF",
    exportingFormat: "Exportando {{format}}",
    compiling: "Compilando",
    renderingFrames: "Renderizando cuadros",
    processing: "Procesando...",
    finalizing: "Finalizando...",
    compilingStatus: "Compilando...",
    status: "Estado",
    format: "Formato",
    frames: "Cuadros",
    cancelExport: "Cancelar exportación",
    savedSuccessfully: "¡{{format}} guardado exitosamente!"
  },
  tutorial: tutorial$1,
  unsavedChanges: unsavedChanges$1,
  fileDialogs: fileDialogs$1
};
const actions = {
  cancel: "取消",
  save: "保存",
  "delete": "删除",
  close: "关闭",
  share: "分享",
  done: "完成",
  open: "打开",
  upload: "上传",
  "export": "导出",
  file: "文件",
  edit: "编辑",
  view: "视图",
  window: "窗口",
  quit: "退出",
  stopRecording: "停止录制"
};
const playback = {
  play: "播放",
  pause: "暂停",
  fullscreen: "全屏",
  exitFullscreen: "退出全屏"
};
const locale = {
  name: "中文",
  short: "中文"
};
const commonZh = {
  actions,
  playback,
  locale
};
const tutorial = {
  triggerLabel: "剪辑功能说明",
  title: "剪辑功能说明",
  description: "了解如何剪掉视频中不需要的部分。",
  explanation: "剪辑工具通过定义您要",
  explanationRemove: "移除",
  explanationCovered: "覆盖",
  explanationEnd: "的片段来工作。被红色剪辑区域覆盖的部分将在导出时被剪掉。",
  visualExample: "示例演示",
  removed: "已移除",
  kept: "保留",
  part1: "第 1 部分",
  part2: "第 2 部分",
  part3: "第 3 部分",
  finalVideo: "最终视频",
  step1Title: "1. 添加剪辑",
  step1Description: "按 T 或点击剪刀图标来标记要移除的片段。",
  step2Title: "2. 调整",
  step2Description: "拖动红色区域的边缘，精确覆盖您要剪掉的部分。"
};
const unsavedChanges = {
  title: "未保存的更改",
  message: "您有未保存的更改。",
  detail: "是否在关闭前保存项目？",
  saveAndClose: "保存并关闭",
  discardAndClose: "放弃并关闭",
  loadProject: "加载项目…",
  saveProject: "保存项目…",
  saveProjectAs: "项目另存为…"
};
const fileDialogs = {
  saveGif: "保存导出的 GIF",
  saveVideo: "保存导出的视频",
  selectVideo: "选择视频文件",
  saveProject: "保存 OpenScreen 项目",
  openProject: "打开 OpenScreen 项目",
  gifImage: "GIF 图片",
  mp4Video: "MP4 视频",
  videoFiles: "视频文件",
  openscreenProject: "OpenScreen 项目",
  allFiles: "所有文件"
};
const dialogsZh = {
  "export": {
    complete: "导出完成",
    yourFormatReady: "您的 {{format}} 已准备就绪",
    showInFolder: "在文件夹中显示",
    finalizingVideo: "正在完成视频导出...",
    compilingGifProgress: "正在编译 GIF... {{progress}}%",
    compilingGifWait: "正在编译 GIF... 这可能需要一些时间",
    takeMoment: "这可能需要一点时间...",
    failed: "导出失败",
    tryAgain: "请重试",
    finalizingVideoTitle: "正在完成视频",
    compilingGif: "正在编译 GIF",
    exportingFormat: "正在导出 {{format}}",
    compiling: "编译中",
    renderingFrames: "渲染帧",
    processing: "处理中...",
    finalizing: "正在完成...",
    compilingStatus: "编译中...",
    status: "状态",
    format: "格式",
    frames: "帧",
    cancelExport: "取消导出",
    savedSuccessfully: "{{format}} 保存成功！"
  },
  tutorial,
  unsavedChanges,
  fileDialogs
};
const messages = {
  en: { common: commonEn, dialogs: dialogsEn },
  "zh-CN": { common: commonZh, dialogs: dialogsZh },
  es: { common: commonEs, dialogs: dialogsEs }
};
let currentLocale = "en";
function setMainLocale(locale2) {
  if (locale2 === "en" || locale2 === "zh-CN" || locale2 === "es") {
    currentLocale = locale2;
  }
}
function getMessageValue(obj, dotPath) {
  const keys = dotPath.split(".");
  let current = obj;
  for (const key of keys) {
    if (current == null || typeof current !== "object") return void 0;
    current = current[key];
  }
  return typeof current === "string" ? current : void 0;
}
function interpolate(str, vars) {
  return str;
}
function mainT(namespace, key, vars) {
  const value = getMessageValue(messages[currentLocale]?.[namespace], key) ?? getMessageValue(messages.en?.[namespace], key);
  if (value == null) return `${namespace}.${key}`;
  return interpolate(value);
}
function normalizePath$1(value) {
  if (typeof value !== "string") {
    return void 0;
  }
  const trimmed = value.trim();
  return trimmed ? trimmed : void 0;
}
function normalizeProjectMedia(candidate) {
  if (!candidate || typeof candidate !== "object") {
    return null;
  }
  const raw = candidate;
  const screenVideoPath = normalizePath$1(raw.screenVideoPath);
  if (!screenVideoPath) {
    return null;
  }
  const webcamVideoPath = normalizePath$1(raw.webcamVideoPath);
  return webcamVideoPath ? { screenVideoPath, webcamVideoPath } : {
    screenVideoPath
  };
}
function normalizeRecordingSession(candidate) {
  if (!candidate || typeof candidate !== "object") {
    return null;
  }
  const raw = candidate;
  const media = normalizeProjectMedia(raw);
  if (!media) {
    return null;
  }
  return {
    ...media,
    createdAt: typeof raw.createdAt === "number" && Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now()
  };
}
const PROJECT_FILE_EXTENSION = "openscreen";
const SHORTCUTS_FILE = path.join(app.getPath("userData"), "shortcuts.json");
const RECORDING_SESSION_SUFFIX = ".session.json";
function isValidSelectedSource(value) {
  if (!value || typeof value !== "object") return false;
  const source = value;
  return typeof source.name === "string" && typeof source.id === "string";
}
function isSafeExternalUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" || parsed.protocol === "mailto:";
  } catch {
    return false;
  }
}
let selectedSource = null;
let currentProjectPath = null;
let currentRecordingSession = null;
function normalizePath(filePath) {
  return path.resolve(filePath);
}
function normalizeVideoSourcePath(videoPath) {
  if (typeof videoPath !== "string") {
    return null;
  }
  const trimmed = videoPath.trim();
  if (!trimmed) {
    return null;
  }
  if (/^file:\/\//i.test(trimmed)) {
    try {
      return fileURLToPath(trimmed);
    } catch {
    }
  }
  return trimmed;
}
function isTrustedProjectPath(filePath) {
  if (!filePath || !currentProjectPath) {
    return false;
  }
  return normalizePath(filePath) === normalizePath(currentProjectPath);
}
function setCurrentRecordingSessionState(session2) {
  currentRecordingSession = session2;
}
function getSessionManifestPathForVideo(videoPath) {
  const parsed = path.parse(videoPath);
  const baseName = parsed.name.endsWith("-webcam") ? parsed.name.slice(0, -"-webcam".length) : parsed.name;
  return path.join(parsed.dir, `${baseName}${RECORDING_SESSION_SUFFIX}`);
}
async function loadRecordedSessionForVideoPath(videoPath) {
  const normalizedVideoPath = normalizeVideoSourcePath(videoPath);
  if (!normalizedVideoPath) {
    return null;
  }
  try {
    const manifestPath = getSessionManifestPathForVideo(normalizedVideoPath);
    const content = await fs.readFile(manifestPath, "utf-8");
    const session2 = normalizeRecordingSession(JSON.parse(content));
    if (!session2) {
      return null;
    }
    const normalizedSession = {
      ...session2,
      screenVideoPath: normalizeVideoSourcePath(session2.screenVideoPath) ?? session2.screenVideoPath,
      ...session2.webcamVideoPath ? {
        webcamVideoPath: normalizeVideoSourcePath(session2.webcamVideoPath) ?? session2.webcamVideoPath
      } : {}
    };
    const targetPath = normalizePath(normalizedVideoPath);
    const screenMatches = normalizePath(normalizedSession.screenVideoPath) === targetPath;
    const webcamMatches = normalizedSession.webcamVideoPath ? normalizePath(normalizedSession.webcamVideoPath) === targetPath : false;
    return screenMatches || webcamMatches ? normalizedSession : null;
  } catch {
    return null;
  }
}
async function storeRecordedSessionFiles(payload) {
  const createdAt = typeof payload.createdAt === "number" && Number.isFinite(payload.createdAt) ? payload.createdAt : Date.now();
  const screenVideoPath = path.join(RECORDINGS_DIR, payload.screen.fileName);
  await fs.writeFile(screenVideoPath, Buffer.from(payload.screen.videoData));
  let webcamVideoPath;
  if (payload.webcam) {
    webcamVideoPath = path.join(RECORDINGS_DIR, payload.webcam.fileName);
    await fs.writeFile(webcamVideoPath, Buffer.from(payload.webcam.videoData));
  }
  const session2 = webcamVideoPath ? { screenVideoPath, webcamVideoPath, createdAt } : { screenVideoPath, createdAt };
  setCurrentRecordingSessionState(session2);
  currentProjectPath = null;
  const telemetryPath = `${screenVideoPath}.cursor.json`;
  if (pendingCursorSamples.length > 0) {
    await fs.writeFile(
      telemetryPath,
      JSON.stringify({ version: CURSOR_TELEMETRY_VERSION, samples: pendingCursorSamples }, null, 2),
      "utf-8"
    );
  }
  pendingCursorSamples = [];
  const sessionManifestPath = path.join(
    RECORDINGS_DIR,
    `${path.parse(payload.screen.fileName).name}${RECORDING_SESSION_SUFFIX}`
  );
  await fs.writeFile(sessionManifestPath, JSON.stringify(session2, null, 2), "utf-8");
  return {
    success: true,
    path: screenVideoPath,
    session: session2,
    message: "Recording session stored successfully"
  };
}
const CURSOR_TELEMETRY_VERSION = 1;
const CURSOR_SAMPLE_INTERVAL_MS = 100;
const MAX_CURSOR_SAMPLES = 60 * 60 * 10;
let cursorCaptureInterval = null;
let cursorCaptureStartTimeMs = 0;
let activeCursorSamples = [];
let pendingCursorSamples = [];
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function stopCursorCapture() {
  if (cursorCaptureInterval) {
    clearInterval(cursorCaptureInterval);
    cursorCaptureInterval = null;
  }
}
function sampleCursorPoint() {
  const cursor = screen.getCursorScreenPoint();
  const sourceDisplayId = Number(selectedSource?.display_id);
  const sourceDisplay = Number.isFinite(sourceDisplayId) ? screen.getAllDisplays().find((display2) => display2.id === sourceDisplayId) ?? null : null;
  const display = sourceDisplay ?? screen.getDisplayNearestPoint(cursor);
  const bounds = display.bounds;
  const width = Math.max(1, bounds.width);
  const height = Math.max(1, bounds.height);
  const cx = clamp((cursor.x - bounds.x) / width, 0, 1);
  const cy = clamp((cursor.y - bounds.y) / height, 0, 1);
  activeCursorSamples.push({
    timeMs: Math.max(0, Date.now() - cursorCaptureStartTimeMs),
    cx,
    cy
  });
  if (activeCursorSamples.length > MAX_CURSOR_SAMPLES) {
    activeCursorSamples.shift();
  }
}
function registerIpcHandlers(createEditorWindow2, createSourceSelectorWindow2, getMainWindow, getSourceSelectorWindow, onRecordingStateChange) {
  ipcMain.handle("get-sources", async (_, opts) => {
    const sources = await desktopCapturer.getSources(opts);
    return sources.map((source) => ({
      id: source.id,
      name: source.name,
      display_id: source.display_id,
      thumbnail: source.thumbnail ? source.thumbnail.toDataURL() : null,
      appIcon: source.appIcon ? source.appIcon.toDataURL() : null
    }));
  });
  ipcMain.handle("select-source", (_, source) => {
    if (!isValidSelectedSource(source)) {
      return null;
    }
    selectedSource = source;
    const sourceSelectorWin = getSourceSelectorWindow();
    if (sourceSelectorWin) {
      sourceSelectorWin.close();
    }
    return selectedSource;
  });
  ipcMain.handle("get-selected-source", () => {
    return selectedSource;
  });
  ipcMain.handle("request-camera-access", async () => {
    if (process.platform !== "darwin") {
      return { success: true, granted: true, status: "granted" };
    }
    try {
      const status = systemPreferences.getMediaAccessStatus("camera");
      if (status === "granted") {
        return { success: true, granted: true, status };
      }
      if (status === "not-determined") {
        const granted = await systemPreferences.askForMediaAccess("camera");
        return {
          success: true,
          granted,
          status: granted ? "granted" : systemPreferences.getMediaAccessStatus("camera")
        };
      }
      return { success: true, granted: false, status };
    } catch (error) {
      console.error("Failed to request camera access:", error);
      return {
        success: false,
        granted: false,
        status: "unknown",
        error: String(error)
      };
    }
  });
  ipcMain.handle("open-source-selector", () => {
    const sourceSelectorWin = getSourceSelectorWindow();
    if (sourceSelectorWin) {
      sourceSelectorWin.focus();
      return;
    }
    createSourceSelectorWindow2();
  });
  ipcMain.handle("switch-to-editor", () => {
    const mainWin = getMainWindow();
    if (mainWin) {
      mainWin.close();
    }
    createEditorWindow2();
  });
  ipcMain.handle("store-recorded-session", async (_, payload) => {
    try {
      return await storeRecordedSessionFiles(payload);
    } catch (error) {
      console.error("Failed to store recording session:", error);
      return {
        success: false,
        message: "Failed to store recording session",
        error: String(error)
      };
    }
  });
  ipcMain.handle("store-recorded-video", async (_, videoData, fileName) => {
    try {
      return await storeRecordedSessionFiles({
        screen: { videoData, fileName },
        createdAt: Date.now()
      });
    } catch (error) {
      console.error("Failed to store recorded video:", error);
      return {
        success: false,
        message: "Failed to store recorded video",
        error: String(error)
      };
    }
  });
  ipcMain.handle("get-recorded-video-path", async () => {
    try {
      if (currentRecordingSession?.screenVideoPath) {
        return { success: true, path: currentRecordingSession.screenVideoPath };
      }
      const files = await fs.readdir(RECORDINGS_DIR);
      const videoFiles = files.filter(
        (file) => file.endsWith(".webm") && !file.endsWith("-webcam.webm")
      );
      if (videoFiles.length === 0) {
        return { success: false, message: "No recorded video found" };
      }
      const latestVideo = videoFiles.sort().reverse()[0];
      const videoPath = path.join(RECORDINGS_DIR, latestVideo);
      return { success: true, path: videoPath };
    } catch (error) {
      console.error("Failed to get video path:", error);
      return { success: false, message: "Failed to get video path", error: String(error) };
    }
  });
  ipcMain.handle("read-binary-file", async (_, inputPath) => {
    try {
      const normalizedPath = normalizeVideoSourcePath(inputPath);
      if (!normalizedPath) {
        return { success: false, message: "Invalid file path" };
      }
      const data = await fs.readFile(normalizedPath);
      return {
        success: true,
        data: data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
        path: normalizedPath
      };
    } catch (error) {
      console.error("Failed to read binary file:", error);
      return {
        success: false,
        message: "Failed to read binary file",
        error: String(error)
      };
    }
  });
  ipcMain.handle("set-recording-state", (_, recording) => {
    if (recording) {
      stopCursorCapture();
      activeCursorSamples = [];
      pendingCursorSamples = [];
      cursorCaptureStartTimeMs = Date.now();
      sampleCursorPoint();
      cursorCaptureInterval = setInterval(sampleCursorPoint, CURSOR_SAMPLE_INTERVAL_MS);
    } else {
      stopCursorCapture();
      pendingCursorSamples = [...activeCursorSamples];
      activeCursorSamples = [];
    }
    const source = selectedSource || { name: "Screen" };
    if (onRecordingStateChange) {
      onRecordingStateChange(recording, source.name);
    }
  });
  ipcMain.handle("get-cursor-telemetry", async (_, videoPath) => {
    const targetVideoPath = normalizeVideoSourcePath(
      videoPath ?? currentRecordingSession?.screenVideoPath
    );
    if (!targetVideoPath) {
      return { success: true, samples: [] };
    }
    const telemetryPath = `${targetVideoPath}.cursor.json`;
    try {
      const content = await fs.readFile(telemetryPath, "utf-8");
      const parsed = JSON.parse(content);
      const rawSamples = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.samples) ? parsed.samples : [];
      const samples = rawSamples.filter((sample) => Boolean(sample && typeof sample === "object")).map((sample) => {
        const point = sample;
        return {
          timeMs: typeof point.timeMs === "number" && Number.isFinite(point.timeMs) ? Math.max(0, point.timeMs) : 0,
          cx: typeof point.cx === "number" && Number.isFinite(point.cx) ? clamp(point.cx, 0, 1) : 0.5,
          cy: typeof point.cy === "number" && Number.isFinite(point.cy) ? clamp(point.cy, 0, 1) : 0.5
        };
      }).sort((a, b) => a.timeMs - b.timeMs);
      return { success: true, samples };
    } catch (error) {
      const nodeError = error;
      if (nodeError.code === "ENOENT") {
        return { success: true, samples: [] };
      }
      console.error("Failed to load cursor telemetry:", error);
      return {
        success: false,
        message: "Failed to load cursor telemetry",
        error: String(error),
        samples: []
      };
    }
  });
  ipcMain.handle("open-external-url", async (_, url) => {
    if (typeof url !== "string" || !isSafeExternalUrl(url)) {
      return { success: false, error: "Invalid URL" };
    }
    try {
      await shell.openExternal(url);
      return { success: true };
    } catch (error) {
      console.error("Failed to open URL:", error);
      return { success: false, error: String(error) };
    }
  });
  ipcMain.handle("get-asset-base-path", () => {
    try {
      if (app.isPackaged) {
        const assetPath2 = path.join(process.resourcesPath, "assets");
        return pathToFileURL(`${assetPath2}${path.sep}`).toString();
      }
      const assetPath = path.join(app.getAppPath(), "public", "assets");
      return pathToFileURL(`${assetPath}${path.sep}`).toString();
    } catch (err) {
      console.error("Failed to resolve asset base path:", err);
      return null;
    }
  });
  ipcMain.handle("save-exported-video", async (_, videoData, fileName) => {
    try {
      const isGif = fileName.toLowerCase().endsWith(".gif");
      const filters = isGif ? [{ name: mainT("dialogs", "fileDialogs.gifImage"), extensions: ["gif"] }] : [{ name: mainT("dialogs", "fileDialogs.mp4Video"), extensions: ["mp4"] }];
      const result = await dialog.showSaveDialog({
        title: isGif ? mainT("dialogs", "fileDialogs.saveGif") : mainT("dialogs", "fileDialogs.saveVideo"),
        defaultPath: path.join(app.getPath("downloads"), fileName),
        filters,
        properties: ["createDirectory", "showOverwriteConfirmation"]
      });
      if (result.canceled || !result.filePath) {
        return {
          success: false,
          canceled: true,
          message: "Export canceled"
        };
      }
      await fs.writeFile(result.filePath, Buffer.from(videoData));
      return {
        success: true,
        path: result.filePath,
        message: "Video exported successfully"
      };
    } catch (error) {
      console.error("Failed to save exported video:", error);
      return {
        success: false,
        message: "Failed to save exported video",
        error: String(error)
      };
    }
  });
  ipcMain.handle("open-video-file-picker", async () => {
    try {
      const result = await dialog.showOpenDialog({
        title: mainT("dialogs", "fileDialogs.selectVideo"),
        defaultPath: RECORDINGS_DIR,
        filters: [
          {
            name: mainT("dialogs", "fileDialogs.videoFiles"),
            extensions: ["webm", "mp4", "mov", "avi", "mkv"]
          },
          { name: mainT("dialogs", "fileDialogs.allFiles"), extensions: ["*"] }
        ],
        properties: ["openFile"]
      });
      if (result.canceled || result.filePaths.length === 0) {
        return { success: false, canceled: true };
      }
      currentProjectPath = null;
      return {
        success: true,
        path: result.filePaths[0]
      };
    } catch (error) {
      console.error("Failed to open file picker:", error);
      return {
        success: false,
        message: "Failed to open file picker",
        error: String(error)
      };
    }
  });
  ipcMain.handle("reveal-in-folder", async (_, filePath) => {
    try {
      shell.showItemInFolder(filePath);
      return { success: true };
    } catch (error) {
      console.error(`Error revealing item in folder: ${filePath}`, error);
      try {
        const openPathResult = await shell.openPath(path.dirname(filePath));
        if (openPathResult) {
          return { success: false, error: openPathResult };
        }
        return { success: true, message: "Could not reveal item, but opened directory." };
      } catch (openError) {
        console.error(`Error opening directory: ${path.dirname(filePath)}`, openError);
        return { success: false, error: String(error) };
      }
    }
  });
  ipcMain.handle(
    "save-project-file",
    async (_, projectData, suggestedName, existingProjectPath) => {
      try {
        const trustedExistingProjectPath = isTrustedProjectPath(existingProjectPath) ? existingProjectPath : null;
        if (trustedExistingProjectPath) {
          await fs.writeFile(
            trustedExistingProjectPath,
            JSON.stringify(projectData, null, 2),
            "utf-8"
          );
          currentProjectPath = trustedExistingProjectPath;
          return {
            success: true,
            path: trustedExistingProjectPath,
            message: "Project saved successfully"
          };
        }
        const safeName = (suggestedName || `project-${Date.now()}`).replace(/[^a-zA-Z0-9-_]/g, "_");
        const defaultName = safeName.endsWith(`.${PROJECT_FILE_EXTENSION}`) ? safeName : `${safeName}.${PROJECT_FILE_EXTENSION}`;
        const result = await dialog.showSaveDialog({
          title: mainT("dialogs", "fileDialogs.saveProject"),
          defaultPath: path.join(RECORDINGS_DIR, defaultName),
          filters: [
            {
              name: mainT("dialogs", "fileDialogs.openscreenProject"),
              extensions: [PROJECT_FILE_EXTENSION]
            },
            { name: "JSON", extensions: ["json"] }
          ],
          properties: ["createDirectory", "showOverwriteConfirmation"]
        });
        if (result.canceled || !result.filePath) {
          return {
            success: false,
            canceled: true,
            message: "Save project canceled"
          };
        }
        await fs.writeFile(result.filePath, JSON.stringify(projectData, null, 2), "utf-8");
        currentProjectPath = result.filePath;
        return {
          success: true,
          path: result.filePath,
          message: "Project saved successfully"
        };
      } catch (error) {
        console.error("Failed to save project file:", error);
        return {
          success: false,
          message: "Failed to save project file",
          error: String(error)
        };
      }
    }
  );
  ipcMain.handle("load-project-file", async () => {
    try {
      const result = await dialog.showOpenDialog({
        title: mainT("dialogs", "fileDialogs.openProject"),
        defaultPath: RECORDINGS_DIR,
        filters: [
          {
            name: mainT("dialogs", "fileDialogs.openscreenProject"),
            extensions: [PROJECT_FILE_EXTENSION]
          },
          { name: "JSON", extensions: ["json"] },
          { name: mainT("dialogs", "fileDialogs.allFiles"), extensions: ["*"] }
        ],
        properties: ["openFile"]
      });
      if (result.canceled || result.filePaths.length === 0) {
        return { success: false, canceled: true, message: "Open project canceled" };
      }
      const filePath = result.filePaths[0];
      const content = await fs.readFile(filePath, "utf-8");
      const project = JSON.parse(content);
      currentProjectPath = filePath;
      if (project && typeof project === "object") {
        const rawProject = project;
        const media = normalizeProjectMedia(rawProject.media) ?? (typeof rawProject.videoPath === "string" ? {
          screenVideoPath: normalizeVideoSourcePath(rawProject.videoPath) ?? rawProject.videoPath
        } : null);
        setCurrentRecordingSessionState(media ? { ...media, createdAt: Date.now() } : null);
      }
      return {
        success: true,
        path: filePath,
        project
      };
    } catch (error) {
      console.error("Failed to load project file:", error);
      return {
        success: false,
        message: "Failed to load project file",
        error: String(error)
      };
    }
  });
  ipcMain.handle("load-current-project-file", async () => {
    try {
      if (!currentProjectPath) {
        return { success: false, message: "No active project" };
      }
      const content = await fs.readFile(currentProjectPath, "utf-8");
      const project = JSON.parse(content);
      if (project && typeof project === "object") {
        const rawProject = project;
        const media = normalizeProjectMedia(rawProject.media) ?? (typeof rawProject.videoPath === "string" ? {
          screenVideoPath: normalizeVideoSourcePath(rawProject.videoPath) ?? rawProject.videoPath
        } : null);
        setCurrentRecordingSessionState(media ? { ...media, createdAt: Date.now() } : null);
      }
      return {
        success: true,
        path: currentProjectPath,
        project
      };
    } catch (error) {
      console.error("Failed to load current project file:", error);
      return {
        success: false,
        message: "Failed to load current project file",
        error: String(error)
      };
    }
  });
  ipcMain.handle("set-current-recording-session", (_, session2) => {
    const normalized = normalizeRecordingSession(session2);
    setCurrentRecordingSessionState(normalized);
    currentProjectPath = null;
    return { success: true, session: normalized ?? void 0 };
  });
  ipcMain.handle("get-current-recording-session", () => {
    return currentRecordingSession ? { success: true, session: currentRecordingSession } : { success: false };
  });
  ipcMain.handle("set-current-video-path", async (_, path2) => {
    const restoredSession = await loadRecordedSessionForVideoPath(path2);
    if (restoredSession) {
      setCurrentRecordingSessionState(restoredSession);
    } else {
      setCurrentRecordingSessionState({
        screenVideoPath: normalizeVideoSourcePath(path2) ?? path2,
        createdAt: Date.now()
      });
    }
    currentProjectPath = null;
    return { success: true };
  });
  ipcMain.handle("get-current-video-path", () => {
    return currentRecordingSession?.screenVideoPath ? { success: true, path: currentRecordingSession.screenVideoPath } : { success: false };
  });
  ipcMain.handle("clear-current-video-path", () => {
    setCurrentRecordingSessionState(null);
    return { success: true };
  });
  ipcMain.handle("get-platform", () => {
    return process.platform;
  });
  ipcMain.handle("get-shortcuts", async () => {
    try {
      const data = await fs.readFile(SHORTCUTS_FILE, "utf-8");
      return JSON.parse(data);
    } catch {
      return null;
    }
  });
  ipcMain.handle("save-shortcuts", async (_, shortcuts) => {
    try {
      await fs.writeFile(SHORTCUTS_FILE, JSON.stringify(shortcuts, null, 2), "utf-8");
      return { success: true };
    } catch (error) {
      console.error("Failed to save shortcuts:", error);
      return { success: false, error: String(error) };
    }
  });
}
const moduleDir$1 = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.join(moduleDir$1, "../..");
const VITE_DEV_SERVER_URL$1 = process.env["ELECTRON_RENDERER_URL"];
const RENDERER_DIST$1 = path.join(APP_ROOT, "out/renderer");
const HEADLESS = process.env["HEADLESS"] === "true";
let hudOverlayWindow = null;
function hardenWebContents(win) {
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) {
      void shell.openExternal(url);
    }
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (event) => {
    event.preventDefault();
  });
}
ipcMain.on("hud-overlay-hide", () => {
  if (hudOverlayWindow && !hudOverlayWindow.isDestroyed()) {
    hudOverlayWindow.minimize();
  }
});
function createHudOverlayWindow() {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { workArea } = primaryDisplay;
  const windowWidth = 600;
  const windowHeight = 160;
  const x = Math.floor(workArea.x + (workArea.width - windowWidth) / 2);
  const y = Math.floor(workArea.y + workArea.height - windowHeight - 5);
  const win = new BrowserWindow({
    width: windowWidth,
    height: windowHeight,
    minWidth: 600,
    maxWidth: 600,
    minHeight: 160,
    maxHeight: 160,
    x,
    y,
    frame: false,
    transparent: true,
    resizable: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    hasShadow: false,
    show: !HEADLESS,
    webPreferences: {
      preload: path.join(moduleDir$1, "../preload/index.mjs"),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      backgroundThrottling: false
    }
  });
  hardenWebContents(win);
  win.webContents.on("did-finish-load", () => {
    win?.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  });
  hudOverlayWindow = win;
  win.on("closed", () => {
    if (hudOverlayWindow === win) {
      hudOverlayWindow = null;
    }
  });
  if (VITE_DEV_SERVER_URL$1) {
    win.loadURL(VITE_DEV_SERVER_URL$1 + "?windowType=hud-overlay");
  } else {
    win.loadFile(path.join(RENDERER_DIST$1, "index.html"), {
      query: { windowType: "hud-overlay" }
    });
  }
  return win;
}
function createEditorWindow() {
  const isMac = process.platform === "darwin";
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    ...isMac && {
      titleBarStyle: "hiddenInset",
      trafficLightPosition: { x: 12, y: 12 }
    },
    transparent: false,
    resizable: true,
    alwaysOnTop: false,
    skipTaskbar: false,
    title: "OpenScreen",
    backgroundColor: "#000000",
    show: !HEADLESS,
    webPreferences: {
      preload: path.join(moduleDir$1, "../preload/index.mjs"),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      backgroundThrottling: false
    }
  });
  hardenWebContents(win);
  win.maximize();
  win.webContents.on("did-finish-load", () => {
    win?.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  });
  if (VITE_DEV_SERVER_URL$1) {
    win.loadURL(VITE_DEV_SERVER_URL$1 + "?windowType=editor");
  } else {
    win.loadFile(path.join(RENDERER_DIST$1, "index.html"), {
      query: { windowType: "editor" }
    });
  }
  return win;
}
function createSourceSelectorWindow() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;
  const win = new BrowserWindow({
    width: 620,
    height: 420,
    minHeight: 350,
    maxHeight: 500,
    x: Math.round((width - 620) / 2),
    y: Math.round((height - 420) / 2),
    frame: false,
    resizable: false,
    alwaysOnTop: true,
    transparent: true,
    backgroundColor: "#00000000",
    webPreferences: {
      preload: path.join(moduleDir$1, "../preload/index.mjs"),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });
  hardenWebContents(win);
  if (VITE_DEV_SERVER_URL$1) {
    win.loadURL(VITE_DEV_SERVER_URL$1 + "?windowType=source-selector");
  } else {
    win.loadFile(path.join(RENDERER_DIST$1, "index.html"), {
      query: { windowType: "source-selector" }
    });
  }
  return win;
}
const moduleDir = path.dirname(fileURLToPath(import.meta.url));
if (process.platform === "darwin") {
  app.commandLine.appendSwitch("disable-features", "MacCatapLoopbackAudioForScreenShare");
}
const RECORDINGS_DIR = path.join(app.getPath("userData"), "recordings");
async function ensureRecordingsDir() {
  try {
    await fs.mkdir(RECORDINGS_DIR, { recursive: true });
    console.log("RECORDINGS_DIR:", RECORDINGS_DIR);
    console.log("User Data Path:", app.getPath("userData"));
  } catch (error) {
    console.error("Failed to create recordings directory:", error);
  }
}
process.env.APP_ROOT = path.join(moduleDir, "../..");
const VITE_DEV_SERVER_URL = process.env["ELECTRON_RENDERER_URL"] ?? process.env["VITE_DEV_SERVER_URL"];
const MAIN_DIST = path.join(process.env.APP_ROOT, "out");
const RENDERER_DIST = path.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, "public") : RENDERER_DIST;
let mainWindow = null;
let sourceSelectorWindow = null;
let tray = null;
let selectedSourceName = "";
const defaultTrayIcon = getTrayIcon("openscreen.png");
const recordingTrayIcon = getTrayIcon("rec-button.png");
function createWindow() {
  mainWindow = createHudOverlayWindow();
}
function showMainWindow() {
  if (mainWindow && !mainWindow.isDestroyed()) {
    if (mainWindow.isMinimized()) {
      mainWindow.restore();
    }
    mainWindow.show();
    mainWindow.focus();
    return;
  }
  createWindow();
}
function isEditorWindow(window) {
  return window.webContents.getURL().includes("windowType=editor");
}
function sendEditorMenuAction(channel) {
  let targetWindow = BrowserWindow.getFocusedWindow() ?? mainWindow;
  if (!targetWindow || targetWindow.isDestroyed() || !isEditorWindow(targetWindow)) {
    createEditorWindowWrapper();
    targetWindow = mainWindow;
    if (!targetWindow || targetWindow.isDestroyed()) return;
    targetWindow.webContents.once("did-finish-load", () => {
      if (!targetWindow || targetWindow.isDestroyed()) return;
      targetWindow.webContents.send(channel);
    });
    return;
  }
  targetWindow.webContents.send(channel);
}
function setupApplicationMenu() {
  const isMac = process.platform === "darwin";
  const template = [];
  if (isMac) {
    template.push({
      label: app.name,
      submenu: [
        { role: "about" },
        { type: "separator" },
        { role: "services" },
        { type: "separator" },
        { role: "hide" },
        { role: "hideOthers" },
        { role: "unhide" },
        { type: "separator" },
        { role: "quit" }
      ]
    });
  }
  template.push(
    {
      label: mainT("common", "actions.file") || "File",
      submenu: [
        {
          label: mainT("dialogs", "unsavedChanges.loadProject") || "Load Project…",
          accelerator: "CmdOrCtrl+O",
          click: () => sendEditorMenuAction("menu-load-project")
        },
        {
          label: mainT("dialogs", "unsavedChanges.saveProject") || "Save Project…",
          accelerator: "CmdOrCtrl+S",
          click: () => sendEditorMenuAction("menu-save-project")
        },
        {
          label: mainT("dialogs", "unsavedChanges.saveProjectAs") || "Save Project As…",
          accelerator: "CmdOrCtrl+Shift+S",
          click: () => sendEditorMenuAction("menu-save-project-as")
        },
        ...isMac ? [] : [{ type: "separator" }, { role: "quit" }]
      ]
    },
    {
      label: mainT("common", "actions.edit") || "Edit",
      submenu: [
        { role: "undo" },
        { role: "redo" },
        { type: "separator" },
        { role: "cut" },
        { role: "copy" },
        { role: "paste" },
        { role: "selectAll" }
      ]
    },
    {
      label: mainT("common", "actions.view") || "View",
      submenu: [
        { role: "reload" },
        { role: "forceReload" },
        { role: "toggleDevTools" },
        { type: "separator" },
        { role: "resetZoom" },
        { role: "zoomIn" },
        { role: "zoomOut" },
        { type: "separator" },
        { role: "togglefullscreen" }
      ]
    },
    {
      label: mainT("common", "actions.window") || "Window",
      submenu: isMac ? [{ role: "minimize" }, { role: "zoom" }, { type: "separator" }, { role: "front" }] : [{ role: "minimize" }, { role: "close" }]
    }
  );
  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}
function createTray() {
  tray = new Tray(defaultTrayIcon);
  tray.on("click", () => {
    showMainWindow();
  });
  tray.on("double-click", () => {
    showMainWindow();
  });
}
function getTrayIcon(filename) {
  return nativeImage.createFromPath(path.join(process.env.VITE_PUBLIC || RENDERER_DIST, filename)).resize({
    width: 24,
    height: 24,
    quality: "best"
  });
}
function updateTrayMenu(recording = false) {
  if (!tray) return;
  const trayIcon = recording ? recordingTrayIcon : defaultTrayIcon;
  const trayToolTip = recording ? `Recording: ${selectedSourceName}` : "OpenScreen";
  const menuTemplate = recording ? [
    {
      label: mainT("common", "actions.stopRecording") || "Stop Recording",
      click: () => {
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.send("stop-recording-from-tray");
        }
      }
    }
  ] : [
    {
      label: mainT("common", "actions.open") || "Open",
      click: () => {
        showMainWindow();
      }
    },
    {
      label: mainT("common", "actions.quit") || "Quit",
      click: () => {
        app.quit();
      }
    }
  ];
  tray.setImage(trayIcon);
  tray.setToolTip(trayToolTip);
  tray.setContextMenu(Menu.buildFromTemplate(menuTemplate));
}
let editorHasUnsavedChanges = false;
let isForceClosing = false;
ipcMain.on("set-has-unsaved-changes", (_, hasChanges) => {
  editorHasUnsavedChanges = hasChanges;
});
function forceCloseEditorWindow(windowToClose) {
  if (!windowToClose || windowToClose.isDestroyed()) return;
  isForceClosing = true;
  setImmediate(() => {
    try {
      if (!windowToClose.isDestroyed()) {
        windowToClose.close();
      }
    } finally {
      isForceClosing = false;
    }
  });
}
function createEditorWindowWrapper() {
  if (mainWindow) {
    isForceClosing = true;
    mainWindow.close();
    isForceClosing = false;
    mainWindow = null;
  }
  mainWindow = createEditorWindow();
  editorHasUnsavedChanges = false;
  mainWindow.on("close", (event) => {
    if (isForceClosing || !editorHasUnsavedChanges) return;
    event.preventDefault();
    const choice = dialog.showMessageBoxSync(mainWindow, {
      type: "warning",
      buttons: [
        mainT("dialogs", "unsavedChanges.saveAndClose"),
        mainT("dialogs", "unsavedChanges.discardAndClose"),
        mainT("common", "actions.cancel")
      ],
      defaultId: 0,
      cancelId: 2,
      title: mainT("dialogs", "unsavedChanges.title"),
      message: mainT("dialogs", "unsavedChanges.message"),
      detail: mainT("dialogs", "unsavedChanges.detail")
    });
    const windowToClose = mainWindow;
    if (!windowToClose || windowToClose.isDestroyed()) return;
    if (choice === 0) {
      windowToClose.webContents.send("request-save-before-close");
      ipcMain.once("save-before-close-done", (_, shouldClose) => {
        if (!shouldClose) return;
        forceCloseEditorWindow(windowToClose);
      });
    } else if (choice === 1) {
      forceCloseEditorWindow(windowToClose);
    }
  });
}
function createSourceSelectorWindowWrapper() {
  sourceSelectorWindow = createSourceSelectorWindow();
  sourceSelectorWindow.on("closed", () => {
    sourceSelectorWindow = null;
  });
  return sourceSelectorWindow;
}
app.on("window-all-closed", () => {
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
app.whenReady().then(async () => {
  session.defaultSession.setPermissionCheckHandler((_webContents, permission) => {
    const allowed = ["media", "audioCapture", "microphone", "videoCapture", "camera"];
    return allowed.includes(permission);
  });
  session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
    const allowed = ["media", "audioCapture", "microphone", "videoCapture", "camera"];
    callback(allowed.includes(permission));
  });
  if (process.platform === "darwin") {
    const micStatus = systemPreferences.getMediaAccessStatus("microphone");
    if (micStatus !== "granted") {
      await systemPreferences.askForMediaAccess("microphone");
    }
  }
  ipcMain.on("hud-overlay-close", () => {
    app.quit();
  });
  ipcMain.handle("set-locale", (_, locale2) => {
    setMainLocale(locale2);
    setupApplicationMenu();
    updateTrayMenu();
  });
  createTray();
  updateTrayMenu();
  setupApplicationMenu();
  await ensureRecordingsDir();
  registerIpcHandlers(
    createEditorWindowWrapper,
    createSourceSelectorWindowWrapper,
    () => mainWindow,
    () => sourceSelectorWindow,
    (recording, sourceName) => {
      selectedSourceName = sourceName;
      if (!tray) createTray();
      updateTrayMenu(recording);
      if (!recording) {
        showMainWindow();
      }
    }
  );
  createWindow();
});
export {
  MAIN_DIST,
  RECORDINGS_DIR,
  RENDERER_DIST,
  VITE_DEV_SERVER_URL
};
