import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { $host } from '../http/handlerApi';

export const AuthorizationContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [customer, setCustomer] = useState(null); 

    const verifyToken = useCallback(async (token) => {
        if (!token) return false;
        try {
            const response = await $host.get('user/check', {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (!response.data?.token) return false;

            localStorage.setItem('authToken', response.data.token);
            setUser(response.data.user);
            setIsAuthenticated(true);
            return true;
        } catch (error) {
            localStorage.removeItem('authToken');
            return false;
        }
    }, []);

    useEffect(() => {
        const initializeAuth = async () => {
            const token = localStorage.getItem('authToken');
            const savedCustomer = localStorage.getItem('guestCustomer');

            if (savedCustomer) {
                setCustomer(JSON.parse(savedCustomer));
            }

            if (token) {
                await verifyToken(token);
            }
            
            setIsLoading(false);
        };
        initializeAuth();
    }, [verifyToken]);

    const login = async (credentials) => {
        try {
            setIsLoading(true);
            const response = await $host.post('user/login', credentials);
            const { token, user: userData } = response.data;
            localStorage.setItem('authToken', token);
            setUser(userData);
            setIsAuthenticated(true);
            return { success: true, user: userData };
        } catch (error) {
            return { success: false, error: 'Ошибка входа' };
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (payload) => {
        try {
            setIsLoading(true);
            const response = await $host.post('user/registration', payload);
            const { token, user: userData } = response.data;
            localStorage.setItem('authToken', token);
            setUser(userData);
            setIsAuthenticated(true);
            return { success: true, user: userData };
        } catch (error) {
            return { success: false, error: 'Ошибка регистрации' };
        } finally {
            setIsLoading(false);
        }
    };

    const logout = useCallback(() => {
        localStorage.removeItem('authToken');
        setUser(null);
        setIsAuthenticated(false);
    }, []);

    const updateCustomer = (data) => {
        setCustomer(data);
        localStorage.setItem('guestCustomer', JSON.stringify(data));
    };

    const value = {
        isAuthenticated,
        isLoading,
        user,
        customer,
        login,
        register,
        logout,
        updateCustomer,
        isAdmin: user?.role === 1,
        isUser: user?.role === 2
    };

    return (
        <AuthorizationContext.Provider value={value}>
            {children}
        </AuthorizationContext.Provider>
    );
};

export const useAuth = () => useContext(AuthorizationContext);