/**
 * @akalin/file_manager_module - Tip Tanımları (types.ts)
 * Yerel & Bulut Dosya Al / Kaydet / Yönet Modülü Veri Transfer Nesneleri (DTO) ve Servis Arayüzleri
 */

import type { IMenuItemDefinition } from '@akalin/module_core';

export type StorageProviderType = 'google' | 'onedrive' | 'dropbox' | string;

export interface StorageIntegrationDTO {
  id: number;
  providerType: StorageProviderType;
  name: string;
  email: string;
  isConnected: boolean;
  usedBytes: number;
  totalBytes: number;
}

export interface CloudFolderItem {
  id: number;
  klasorAdi: string;
  altKlasorler?: CloudFolderItem[];
  provider?: string;
  ustKlasorId?: number | null;
}

export interface CloudFileItem {
  id: number;
  dosyaAdi: string;
  boyut: number;
  contentType?: string;
  dosyaUrl?: string;
  contentHash?: string;
  yuklemeTarihi?: string;
  provider?: string;
  klasorId?: number | null;
  belgeTuru?: string;
  belgeId?: number;
  belgeGuid?: string;
  belgeNo?: string;
  iconUrl?: string;
  ragDestekleniyorMu?: boolean;
  ragAktarildiMi?: boolean;
  ragParcaSayisi?: number;
  ragSayfaSayisi?: number;
  ragTokenSayisi?: number;
  ragGuncellenmeTarihi?: string;
  ragDocId?: string;
}

export interface RagConvertResultDTO {
  success: boolean;
  mesaj?: string;
  docId?: string;
  ragAktarildiMi?: boolean;
  ragSayfaSayisi?: number;
  ragParcaSayisi?: number;
  ragTokenSayisi?: number;
}

export interface RagDocumentStatusDTO {
  bulutDosyaId: number;
  fileName: string;
  supported: boolean;
  status: 'indexing' | 'indexed' | 'failed' | 'not_indexed' | 'unsupported' | string;
  indexingStage?: 'queued' | 'extracting' | 'chunking_agent' | 'chunking_fallback' | 'embedding' | 'saving' | 'indexed' | 'failed' | string;
  indexingProgress: number;
  statusDetail?: string;
  pageCount?: number;
  totalChunks?: number;
  chunkingMode?: string;
  chunkingAgentKod?: string;
  chunkingModel?: string;
  updatedAt?: string;
}

export interface RagSyncAllResultDTO {
  success: boolean;
  indexedCount?: number;
  removedCount?: number;
  mesaj?: string;
}

export interface StorageProviderDefinition {
  id: string;
  label: string;
  active: boolean;
  clientIdKey?: string;
  clientSecretKey?: string;
  docsUrl?: string;
  docsTitle?: string;
  docsDesc?: string;
}

export interface GetFoldersParams {
  provider?: string;
  ustKlasorId?: number | null;
  belgeTuru?: string;
  belgeId?: number;
  belgeGuid?: string;
  belgeNo?: string;
}

export interface CreateFolderParams {
  ad: string;
  provider: string;
  ustKlasorId?: number | null;
}

export interface GetFilesParams {
  klasorId?: number | null;
  provider?: string;
  belgeTuru?: string;
  belgeId?: number;
  belgeGuid?: string;
  belgeNo?: string;
  arama?: string;
  isAttachedOnly?: boolean;
}

export interface UploadFileParams {
  dosya: File;
  provider: string;
  klasorId?: number | null;
  belgeTuru?: string;
  belgeId?: number;
  belgeGuid?: string;
  belgeNo?: string;
  contentHash?: string;
}

export interface RenameFileParams {
  id: number;
  yeniAd: string;
}

export interface SettingKeyValueDTO {
  deger?: string;
  aciklama?: string;
}

/**
 * Dosya İçe Aktarma (FileImportPage) ve Dışa Aktarma (FileExportPage) Ortak Tipleri
 */
export type FileFilterCategory =
  | 'all'
  | 'pdf'
  | 'word'
  | 'txt'
  | 'image'
  | 'png'
  | 'jpg'
  | 'webp_svg'
  | 'excel'
  | 'csv'
  | 'json'
  | 'xml'
  | 'archive';

export type FileSelectionMode = 'single' | 'multiple';

export interface ImportedFileItem {
  id: string;
  name: string;
  size: number;
  extension: string;
  mimeType?: string;
  contentHash?: string;
  source: 'local' | 'cloud';
  localFile?: File;
  cloudFile?: CloudFileItem;
  reusedFromCloud?: boolean;
  arrayBuffer?: ArrayBuffer;
}

export interface ExcelColumnDef {
  key: string;
  label: string;
  type: 'column' | 'select' | 'date';
  expectedType?: 'number' | 'string' | 'date';
  options?: { value: string; label: string }[];
  defaultValue?: any;
  visibleIf?: { key: string; value: any };
  required?: boolean;
}

export interface ExcelSheet {
  name: string;
  isActive: boolean;
  data: any[][];
  maxCols: number;
  validColumns: number[];
  mapping: Record<string, any>;
  isCustomized?: boolean;
}

export type ExportFormatType = 'xlsx' | 'csv' | 'json' | 'xml' | 'txt' | 'html';

export type ExportDestinationType = 'local' | 'cloud' | 'both';

export interface ExportColumnDef {
  key: string;
  label: string;
  selected?: boolean;
  width?: number;
  format?: (value: any, row: any) => any;
}

/**
 * Bağımsız Dosya ve Depolama Servis Adaptörü Sözleşmesi (Adapter Interface)
 */
export interface IStorageServiceAdapter {
  getIntegrations(): Promise<StorageIntegrationDTO[]>;
  disconnectIntegration(id: number): Promise<void>;
  getOAuthLoginUrl(provider: string, name?: string): Promise<{ url: string }>;
  analyzeCloudFiles(): Promise<{ mesaj?: string }>;
  getFolders(params?: GetFoldersParams): Promise<CloudFolderItem[]>;
  createFolder(data: CreateFolderParams): Promise<CloudFolderItem>;
  getFiles(params?: GetFilesParams): Promise<CloudFileItem[]>;
  uploadFile(
    data: UploadFileParams,
    onProgress?: (percent: number, loaded: number, total: number) => void,
    signal?: AbortSignal
  ): Promise<{ dosya: CloudFileItem; mesaj?: string; zatenBuluttaVarMi?: boolean }>;
  downloadFile?(id: number): Promise<ArrayBuffer>;
  renameFile(id: number, yeniAd: string): Promise<CloudFileItem>;
  deleteFile(id: number): Promise<void>;
  convertFileToRag?(id: number): Promise<RagConvertResultDTO>;
  getFileRagStatus?(id: number): Promise<RagDocumentStatusDTO>;
  syncAllFilesToRag?(): Promise<RagSyncAllResultDTO>;
  getSettingByKey?(key: string): Promise<SettingKeyValueDTO | null>;
  saveSettingByKey?(key: string, data: SettingKeyValueDTO): Promise<void>;
}

export type AlertType = 'confirm' | 'warning' | 'info' | 'error';

export type ShowAlertFn = (
  type: AlertType,
  title: string,
  message: string,
  onConfirm?: () => void | Promise<void>,
  confirmText?: string,
  cancelText?: string,
  isDestructive?: boolean
) => void;

export interface CreateStorageModuleOptions {
  id?: string;
  appName?: string;
  baseRoute?: string;
  settingsModuleId?: string;
  order?: number;
  adapter?: IStorageServiceAdapter;
  onNotify?: (type: 'success' | 'error' | 'info' | 'warning', message: string) => void;
  showAlert?: ShowAlertFn;
  isAdmin?: boolean;
  menuItems?: IMenuItemDefinition[];
}

export type CreateFileManagerModuleOptions = CreateStorageModuleOptions;
