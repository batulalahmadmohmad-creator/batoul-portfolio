/**
 * @author Ryan Balieiro
 * @date 2025-05-10
 * @description This provider is responsible for managing the application's language settings and translations.
 */

import React, {createContext, useContext, useEffect, useState} from 'react'
import {useUtils} from "/src/hooks/utils.js"
import {useConstants} from "/src/hooks/constants.js"

export function getInitialLanguageId(languages, defaultId, savedId) {
    const browserId = navigator.language.toLowerCase().split("-")[0]
    return languages.find(language => language.id === savedId)?.id
        || languages.find(language => language.id === browserId)?.id
        || languages.find(language => language.id === defaultId)?.id
        || languages[0]?.id
}

function LanguageProvider({ children, supportedLanguages, defaultLanguageId, appStrings, selectedThemeId }) {
    const constants = useConstants()
    const utils = useUtils()

    const allLanguages = Array.isArray(supportedLanguages) && supportedLanguages.length > 0 ?
        supportedLanguages :
        []

    const defaultLanguage = allLanguages.find(lang => lang.id === defaultLanguageId)
        || allLanguages[0]

    const supportsMultipleLanguages = allLanguages.length >= 2

    const [selectedLanguageId, setSelectedLanguageId] = useState(null)

    /** @constructs **/
    useEffect(() => {
        if(allLanguages.length === 0) {
            utils.log.throwError("LanguageProvider", "The app must support at least one language. Make sure you filled the supportedLanguages property in the settings.json file.")
            return
        }

        setSelectedLanguageId(getInitialLanguageId(allLanguages, defaultLanguageId, utils.storage.getPreferredLanguage()))
    }, [])

    /** @listens selectedLanguageId **/
    useEffect(() => {
        if(!selectedLanguageId)
            return
        utils.storage.setPreferredLanguage(selectedLanguageId)
        document.documentElement.lang = selectedLanguageId
        document.documentElement.dir = selectedLanguageId === "ar" ? "rtl" : "ltr"
    }, [selectedLanguageId])

    const getSelectedLanguage = () => {
        return allLanguages.find(language => language.id === selectedLanguageId)
    }

    const setSelectedLanguage = (language) => {
        setSelectedLanguageId(language.id)
    }

    const getAvailableLanguages = (excludeSelected) => {
        if(!allLanguages)
            return []

        if(!excludeSelected)
            return allLanguages
        return allLanguages.filter(language => language.id !== selectedLanguageId)
    }

    const getTranslation = (locales, key, customFallback) => {
        const selectedLanguageTranslation = _translate(locales?.[selectedLanguageId], key)
        if(selectedLanguageTranslation) return selectedLanguageTranslation

        const defaultLanguageTranslation = _translate(locales?.[defaultLanguage?.id], key)
        if(defaultLanguageTranslation) return defaultLanguageTranslation

        return customFallback !== undefined ?
            parseJsonText(customFallback) :
            ""
    }

    const _translate = (locales, key) => {
        if(!locales) return null

        const field = locales[key]
        if(!field) return null

        if(Array.isArray(field)) {
            return field.length ? field : null
        }
        else {
            return parseJsonText(field)
        }
    }

    const parseJsonText = (text) => {
        if(typeof text !== 'string')
            return text

        return text.replace(/\{\{(.*?)\}\}/g, `<span class="${constants.HTML_CLASSES.textHighlight}">$1</span>`)
            .replace(/\[\[(.*?)\]\]/g, '<strong>$1</strong>')
            .replace("{theme}", selectedThemeId || "default")
    }

    const getString = (key) => {
        const locales = appStrings && appStrings["locales"] ?
            appStrings["locales"] :
            {}

        return getTranslation(locales, key)
    }

    const getDateLocaleString = (date) => {
        if(!date) return ""
        if(utils.date.isSameDay(date)) return `<strong>${getString("present")}</strong>`

        const localeString = date.toLocaleString(
            selectedLanguageId,
            {year: "numeric", month: "short"}
        )
        
        return localeString
            .replaceAll('.', '')
            .replace(/\d{4}/, (year) => `<strong>${year}</strong>`)
            .replace(/^./, (char) => char.toUpperCase())
    }

    const getExperienceTimeString = (date) => {
        if(!date) return null

        const yearsDiff = utils.date.getYearsPassedSince(date)
        const floorYearsDiff = Math.floor(yearsDiff)
        if(floorYearsDiff > 1)
            return getString("experience_year_count_plural").replace("{x}", floorYearsDiff + "+")
        else if(floorYearsDiff === 1)
            return getString("experience_year_count_singular").replace("{x}", floorYearsDiff.toString())
        else
            return getString("experience_year_count_less_than_one")
    }

    return (
        <LanguageContext.Provider value={{
            selectedLanguageId,
            supportsMultipleLanguages,
            setSelectedLanguage,
            getSelectedLanguage,
            getAvailableLanguages,
            getTranslation,
            getString,
            parseJsonText,
            getDateLocaleString,
            getExperienceTimeString
        }}>
            {selectedLanguageId && (
                <>{children}</>
            )}
        </LanguageContext.Provider>
    )
}

const LanguageContext = createContext(null)
/**
 * @return {{
 *    selectedLanguageId: string,
 *    supportsMultipleLanguages: boolean,
 *    setSelectedLanguage: Function,
 *    getSelectedLanguage: Function,
 *    getAvailableLanguages: Function,
 *    getTranslation: Function,
 *    getString: Function,
 *    parseJsonText: Function,
 *    getDateLocaleString: Function,
 *    getExperienceTimeString: Function,
 * }}
 */
export const useLanguage = () => useContext(LanguageContext)

export default LanguageProvider
