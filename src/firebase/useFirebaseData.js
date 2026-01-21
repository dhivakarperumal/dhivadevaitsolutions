import { useState, useEffect } from 'react';
import { db } from './config';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';

// Hook to fetch services from Firebase
export const useServices = (fallbackData = []) => {
  const [services, setServices] = useState(fallbackData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const q = query(collection(db, 'services'), orderBy('order', 'asc'));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const servicesData = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));
          setServices(servicesData);
        }
      } catch (err) {
        console.error('Error fetching services:', err);
        setError(err);
        // Keep fallback data on error
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return { services, loading, error };
};

// Hook to fetch stats from Firebase
export const useStats = (fallbackData = []) => {
  const [stats, setStats] = useState(fallbackData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const q = query(collection(db, 'stats'), orderBy('order', 'asc'));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const statsData = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));
          setStats(statsData);
        }
      } catch (err) {
        console.error('Error fetching stats:', err);
        setError(err);
        // Keep fallback data on error
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return { stats, loading, error };
};

// Hook to fetch company info from Firebase
export const useCompanyInfo = (fallbackData = {}) => {
  const [companyInfo, setCompanyInfo] = useState(fallbackData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCompanyInfo = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'companyInfo'));

        if (!querySnapshot.empty) {
          const doc = querySnapshot.docs[0];
          setCompanyInfo({ id: doc.id, ...doc.data() });
        }
      } catch (err) {
        console.error('Error fetching company info:', err);
        setError(err);
        // Keep fallback data on error
      } finally {
        setLoading(false);
      }
    };

    fetchCompanyInfo();
  }, []);

  return { companyInfo, loading, error };
};

// Hook to fetch "Why Choose Us" reasons from Firebase
export const useReasons = (fallbackData = []) => {
  const [reasons, setReasons] = useState(fallbackData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReasons = async () => {
      try {
        const q = query(collection(db, 'reasons'), orderBy('number', 'asc'));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const reasonsData = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));
          setReasons(reasonsData);
        }
      } catch (err) {
        console.error('Error fetching reasons:', err);
        setError(err);
        // Keep fallback data on error
      } finally {
        setLoading(false);
      }
    };

    fetchReasons();
  }, []);

  return { reasons, loading, error };
};
