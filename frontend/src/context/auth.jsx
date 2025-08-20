import { createContext, useContext, useState } from 'react';
import { setToken as storeToken } from '../api';

const CustomerAuth = createContext(null);
const AdminAuth = createContext(null);

export function CustomerAuthProvider({children}){
  const [user, setUser] = useState(()=>{
    const token = localStorage.getItem('token');
    const name = localStorage.getItem('customer_name');
    const mobile = localStorage.getItem('customer_mobile');
    const email = localStorage.getItem('customer_email');
    return token ? { token, name, mobile, email } : null;
  });
  const login = (data)=>{
    storeToken(data.token, 'token');
    localStorage.setItem('customer_name', data.customer.name || '');
    localStorage.setItem('customer_mobile', data.customer.mobile || '');
    localStorage.setItem('customer_email', data.customer.email || '');
    setUser({ token: data.token, ...data.customer });
  };
  const logout = ()=>{
    storeToken(null, 'token');
    localStorage.removeItem('customer_name');
    localStorage.removeItem('customer_mobile');
    localStorage.removeItem('customer_email');
    setUser(null);
  };
  return <CustomerAuth.Provider value={{user, login, logout}}>{children}</CustomerAuth.Provider>;
}

export function AdminAuthProvider({children}){
  const [admin, setAdmin] = useState(()=>{
    const token = localStorage.getItem('admin_token');
    const username = localStorage.getItem('admin_username');
    return token ? { token, username } : null;
  });
  const login = (data)=>{
    storeToken(data.token, 'admin_token');
    localStorage.setItem('admin_username', data.username);
    setAdmin({ token: data.token, username: data.username });
  };
  const logout = ()=>{
    storeToken(null, 'admin_token');
    localStorage.removeItem('admin_username');
    setAdmin(null);
  };
  return <AdminAuth.Provider value={{admin, login, logout}}>{children}</AdminAuth.Provider>;
}

export const useCustomerAuth = ()=>useContext(CustomerAuth);
export const useAdminAuth = ()=>useContext(AdminAuth);
