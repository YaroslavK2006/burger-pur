import { useState, useCallback, useEffect } from 'react';
import useApi from './useApi';

/**
 * Универсальный хук для работы с файлами (изображениями)
 * 
 * @param {Object} options
 * @param {boolean} [options.multiple=false] — можно ли загружать несколько файлов
 * @param {string} [options.uploadUrl=null] — если указан, файл(ы) будут отправляться на сервер
 * @param {boolean} [options.autoUpload=false] — загружать ли автоматически при выборе
 */
const useFiles = ({ multiple = false, uploadUrl = null, autoUpload = false } = {}) => {
  const { post, loading, error, clearError } = useApi();

  const [files, setFiles] = useState([]); 
  const [previews, setPreviews] = useState([]); 
  const [uploadedUrls, setUploadedUrls] = useState([]); 


  useEffect(() => {
    if (!files.length) return;

    const objectUrls = files.map((file) => URL.createObjectURL(file));
    setPreviews(objectUrls);

    return () => {
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);


  const handleChange = useCallback((e) => {
    const selected = Array.from(e.target.files);
    setFiles(multiple ? selected : [selected[0]]);
  }, [multiple]);

  const setPreviewsManually = useCallback((urls) => {
    setPreviews(urls);
  }, []);


  const removeFile = useCallback((index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setUploadedUrls((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index)); 
  }, []);
  const clearFiles = useCallback(() => {
    setFiles([]);
    setPreviews([]);
    setUploadedUrls([]);
  }, []);

  const uploadFiles = useCallback(async () => {
    if (!uploadUrl || !files.length) return [];

    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));

    const result = await post(uploadUrl, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    if (result.success) {
      const urls = result.data.urls || result.data; 
      setUploadedUrls(urls);
      return urls;
    } else {
      console.error(result.error);
      return [];
    }
  }, [files, uploadUrl, post]);

  useEffect(() => {
    if (autoUpload && files.length && uploadUrl) {
      uploadFiles();
    }
  }, [autoUpload, files, uploadFiles, uploadUrl]);

  return {
    files,
    previews,
    uploadedUrls,
    loading,
    error,
    clearError,
    handleChange,
    uploadFiles,
    removeFile,
    clearFiles,
    setPreviewsManually,
    hasFiles: files.length > 0,
  };
};

export default useFiles;
