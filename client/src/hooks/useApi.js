import { useState, useCallback } from 'react';
import { $authHost } from '../http/handlerApi';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const request = useCallback(async (method, url, requestData = null, options = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      let response;
      
      switch (method.toLowerCase()) {
        case 'get':
          response = await $authHost.get(url, { params: requestData, ...options });
          break;
        case 'post':
          response = await $authHost.post(url, requestData, options);
          break;
        case 'put':
          response = await $authHost.put(url, requestData, options);
          break;
        case 'patch':
          response = await $authHost.patch(url, requestData, options);
          break;
        case 'delete':
          response = await $authHost.delete(url, { data: requestData, ...options });
          break;
        default:
          throw new Error(`Unsupported method: ${method}`);
      }
      
      setData(response.data);
      return { success: true, data: response.data };
      
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Произошла ошибка';
      setError(errorMessage);
      return { success: false, error: errorMessage, status: err.response?.status };
    } finally {
      setLoading(false);
    }
  }, []);

  const get = useCallback((url, params = {}, options = {}) => 
    request('get', url, params, options), [request]);

  const post = useCallback((url, data = {}, options = {}) => 
    request('post', url, data, options), [request]);

  const put = useCallback((url, data = {}, options = {}) => 
    request('put', url, data, options), [request]);

  const patch = useCallback((url, data = {}, options = {}) => 
    request('patch', url, data, options), [request]);

  const del = useCallback((url, data = {}, options = {}) => 
    request('delete', url, data, options), [request]);

  const clearError = useCallback(() => setError(null), []);
  const clearData = useCallback(() => setData(null), []);
  const clearAll = useCallback(() => {
    setError(null);
    setData(null);
  }, []);

  return {
    loading,
    error,
    data,
    request,
    get,
    post,
    put,
    patch,
    delete: del,
    clearError,
    clearData,
    clearAll,
    hasError: !!error,
    hasData: !!data,
  };
};

export default useApi;