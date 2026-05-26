// src/hooks/useFetch.js - Reusable hook for fetching data from APIs
import { useState, useEffect } from 'react';

const useFetch = (fetchFunction, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetchFunction();
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

 
  useEffect(() => {
    loadData();
  }, dependencies);

  return { data, loading, error, refetch: loadData };
};

export default useFetch;
