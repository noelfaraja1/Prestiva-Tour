import { createContext, useCallback, useContext, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { STRINGS } from '../utils/i18n.js';
import { formatMoney } from '../utils/format.js';

/**
 * Global front-end state: language, currency, favourites and the (mock) signed-in user.
 * Persisted in localStorage so it survives reloads. Replace `user` with the Laravel Sanctum
 * session when the API is connected (see services/authService.js).
 */
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLang] = useLocalStorage('prv-lang', 'en');
  const [currency, setCurrency] = useLocalStorage('prv-currency', 'USD');
  const [favorites, setFavorites] = useLocalStorage('prv-favorites', []);
  const [user, setUser] = useLocalStorage('prv-user', null);

  const toggleFavorite = useCallback((key) => {
    setFavorites((f) => (f.includes(key) ? f.filter((x) => x !== key) : [...f, key]));
  }, [setFavorites]);

  const value = useMemo(() => ({
    lang, setLang, t: STRINGS[lang] ?? STRINGS.en,
    currency, setCurrency, money: (usd) => formatMoney(usd, currency),
    favorites, toggleFavorite, isFavorite: (key) => favorites.includes(key),
    user, setUser, signOut: () => setUser(null),
  }), [lang, setLang, currency, setCurrency, favorites, toggleFavorite, user, setUser]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
