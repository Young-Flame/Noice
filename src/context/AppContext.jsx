import React, { createContext, useState, useMemo, useCallback, useEffect } from "react";


export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);

  // Auth Re-hydration
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (token && storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      } catch (err) {
        console.error("Failed to parse stored user", err);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    }
    setIsInitializing(false);
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const getID = (p) => p.id || p._id;
      const pid = getID(product);
      const exists = prev.find((p) => getID(p) === pid);
      if (exists) return prev.map((p) => getID(p) === pid ? { ...p, qty: p.qty + 1 } : p);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((p) => (p.id || p._id) !== id));

  const isInCart = useCallback((id) => cart.some((p) => (p.id || p._id) === id), [cart]);

  const addToWishlist = (product) => {
    setWishlist((prev) => {
      const getID = (p) => p.id || p._id;
      const pid = getID(product);
      return prev.find((p) => getID(p) === pid) ? prev : [...prev, product];
    });
  };

  const removeFromWishlist = (id) => setWishlist((prev) => prev.filter((p) => (p.id || p._id) !== id));

  const isInWishlist = useCallback((id) => wishlist.some((p) => (p.id || p._id) === id), [wishlist]);

  const login = (userData, token) => {
    setCurrentUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", token);
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const value = useMemo(
    () => ({ cart, wishlist, addToCart, removeFromCart, isInCart, addToWishlist, removeFromWishlist, isInWishlist, isAuthenticated, currentUser, login, logout, setCurrentUser, setIsAuthenticated, isInitializing }),
    [cart, wishlist, isInCart, isInWishlist, isAuthenticated, currentUser, isInitializing]
  );

  return <AppContext.Provider value={value}>{!isInitializing && children}</AppContext.Provider>;
}


