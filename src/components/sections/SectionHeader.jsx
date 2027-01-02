import "./SectionHeader.scss"
import React from 'react'
import {useViewport} from "/src/providers/ViewportProvider.jsx"
import {useParser} from "/src/hooks/parser.js"

import {useData} from "/src/providers/DataProvider.jsx"
import {useLanguage} from "/src/providers/LanguageProvider.jsx"

function SectionHeader({ section }) {
    const viewport = useViewport()
    const language = useLanguage()
    const contact = useData().getSections().find(entry => entry.id === "contact")
    const whatsapp = contact?.data.articles.find(article => article.component === "ArticleInfoList")
        ?.items.find(item => item.link?.href?.startsWith("https://wa.me/"))
    const parser = useParser()

    const isMobileLayout = viewport.isMobileLayout()
    const parsedTitle = parser.parseSectionTitle(section)

    const titleClass = !isMobileLayout ?
        `lead-4` :
        ``

    return (
        <header className={`section-header`}>
            {whatsapp && (
                <a className="quick-chat text-3" href={whatsapp.link.href}
                   target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-whatsapp" aria-hidden="true"/>
                    {language.getTranslation(whatsapp.locales, "title")}
                </a>
            )}
            {parsedTitle.prefix && (
                <div className={`section-header-prefix lead-2 mb-2`}>
                    <i className={`fa-solid fa-cubes`}/>
                    <span dangerouslySetInnerHTML={{__html: parsedTitle.prefix}}/>
                </div>
            )}

            <h2 className={`section-header-title ${titleClass} h3`}
                dangerouslySetInnerHTML={{__html: parsedTitle.title}}/>
        </header>
    )
}

export default SectionHeader