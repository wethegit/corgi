import { useContext } from "react"

import { CurrentPageContext, LocaleContext } from "@local/context"

/**
 * Retrieve locale data for the currently visible page.
 *
 * @example
 * -------
 * const { locale, localeMap, globals, page, alternativeLocales } = useLocale()
 * -------
 *
 * @returns {Object} returns an object containing the locale, global locale
 * data, page-level locale data, any values defined in config-locales.js
 * localesMap, and alternativeLocales available for the current page.
 */
export function useLocale(setPage) {
  const currentPage = useContext(CurrentPageContext)
  const localeCache = useContext(LocaleContext)

  const page = setPage && localeCache.has(setPage) ? setPage : currentPage
  return { ...localeCache.get(page) }
}
