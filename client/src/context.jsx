import { createContext, useContext, useEffect, useState } from 'react'; import api, { unwrap } from './api';
const AuthContext=createContext(null);
export function AuthProvider({children}) {
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('shopease_user'))}catch{return null}});
 const [token,setToken]=useState(()=>localStorage.getItem('shopease_token'));
 const [cartCount,setCartCount]=useState(0);
 const save=(data)=>{setToken(data.token);setUser(data.user);localStorage.setItem('shopease_token',data.token);localStorage.setItem('shopease_user',JSON.stringify(data.user));};
 const logout=()=>{setToken(null);setUser(null);localStorage.removeItem('shopease_token');localStorage.removeItem('shopease_user');setCartCount(0)};
 useEffect(()=>{if(token){api.get('/cart').then(r=>setCartCount(unwrap(r).items?.reduce((s,i)=>s+i.quantity,0)||0)).catch(()=>{});}},[token]);
 return <AuthContext.Provider value={{user,token,cartCount,setCartCount,save,logout}}>{children}</AuthContext.Provider>
}
export const useAuth=()=>useContext(AuthContext);
