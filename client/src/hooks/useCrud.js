import { useState, useCallback, useEffect } from 'react';
import useApi from './useApi';

const useCrud = (endpoint) => {
  const { get, post, put, delete: del, loading, error, clearError } = useApi();

  const isSingle = endpoint.includes('/user') || endpoint.includes('profile');

  const [items, setItems] = useState(isSingle ? null : []);
  const [selected, setSelected] = useState(null);

  const extractData = (data) => {
    if (!data) return isSingle ? null : [];

    if (isSingle) return data;

    if (Array.isArray(data)) return data;
    if (Array.isArray(data.rows)) return data.rows;

    const plural = endpoint.endsWith('s') ? endpoint : endpoint + 's';
    if (Array.isArray(data[plural])) return data[plural];

    const firstArray = Object.values(data).find((v) => Array.isArray(v));
    if (firstArray) return firstArray;

    return isSingle ? data : [];
  };

  const fetchAll = useCallback(async () => {
    const result = await get(endpoint);

    if (result.success) {
      const parsed = extractData(result.data);
      setItems(parsed);
    } else {
      setItems(isSingle ? null : []);
    }

    return result;
  }, [get, endpoint, isSingle]);

  const isFormData = (data) =>
    typeof FormData !== 'undefined' && data instanceof FormData;

  const createItem = useCallback(
    async (payload) => {
      const options = isFormData(payload)
        ? { headers: { 'Content-Type': 'multipart/form-data' } }
        : {};

      const result = await post(endpoint, payload, options);

      if (result.success) await fetchAll();

      return result;
    },
    [post, fetchAll, endpoint]
  );

  const updateItem = useCallback(
    async (id, payload) => {
      const options = isFormData(payload)
        ? { headers: { 'Content-Type': 'multipart/form-data' } }
        : {};

      const url = isSingle ? endpoint : `${endpoint}/${id}`;
      const result = await put(url, payload, options);

      if (result.success) {
        if (isSingle) {
          setItems(result.data.user || result.data);
        } else {
          await fetchAll();
        }
      }

      return result;
    },
    [put, fetchAll, endpoint, isSingle]
  );

  const deleteItem = useCallback(
    async (id) => {
      const result = await del(`${endpoint}/${id}`);
      if (result.success) await fetchAll();
      return result;
    },
    [del, fetchAll, endpoint]
  );

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return {
    items,
    loading,
    error,
    clearError,
    selected,
    setSelected,
    clearSelected: () => setSelected(null),
    fetchAll,
    createItem,
    updateItem,
    deleteItem,
  };
};

export default useCrud;
