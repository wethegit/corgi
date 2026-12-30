import { createContext, useState, useEffect, useContext } from "react"

import { SiteStateContext } from "@local/context"

/**
 * Maintains a globally-available data store for the current locale.
 *
 * For the most part, you should use the `useLocale` interface
 * to work with this context (see `/hooks/use-locale.js`)
 */
export const LocaleContext = createContext()
export const CurrentPageContext = createContext()

export function LocaleProvider({ children, locale }) {
  const [localeCache, setCache] = useState(() => new Map())
  const { addPage, pageHistory } = useContext(SiteStateContext)
  // History updates after navigation. The incoming page name can be null on error pages.
  const currentPage = locale ? locale.pageName : pageHistory[0]

  // Update the cache before rendering children, including language changes on the same page.
  if (locale && localeCache.get(locale.pageName) !== locale) {
    setCache(new Map(localeCache).set(locale.pageName, locale))
  }

  useEffect(() => {
    if (locale) addPage(locale.pageName)
  }, [locale, addPage])

  return (
    <LocaleContext.Provider value={localeCache}>
      <CurrentPageContext.Provider value={currentPage}>
        {children}
      </CurrentPageContext.Provider>
    </LocaleContext.Provider>
  )
}
