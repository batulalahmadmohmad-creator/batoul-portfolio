import "./ArticleStack.scss"
import React, {useEffect, useRef, useState} from 'react'
import Article from "/src/components/articles/base/Article.jsx"
import {SiCss, SiDocker, SiExpress, SiGit, SiGithub, SiHtml5, SiJavascript,
    SiNodedotjs, SiPostgresql, SiPython, SiReact, SiTypescript} from "react-icons/si"
import {FaDatabase} from "react-icons/fa"
import AvatarView from "/src/components/generic/AvatarView.jsx"
import Transitionable from "/src/components/capabilities/Transitionable.jsx"
import {useLanguage} from "/src/providers/LanguageProvider.jsx"
import {useTheme} from "/src/providers/ThemeProvider.jsx"

/**
 * @param {ArticleDataWrapper} dataWrapper
 * @param {Number} id
 * @return {JSX.Element}
 * @constructor
 */
function ArticleStack({ dataWrapper, id }) {
    const [selectedItemCategoryId, setSelectedItemCategoryId] = useState(null)

    return (
        <Article id={dataWrapper.uniqueId}
                 type={Article.Types.SPACING_DEFAULT}
                 dataWrapper={dataWrapper}
                 className={`article-stack`}
                 selectedItemCategoryId={selectedItemCategoryId}
                 setSelectedItemCategoryId={setSelectedItemCategoryId}>
            <ArticleStackItems dataWrapper={dataWrapper}
                               selectedItemCategoryId={selectedItemCategoryId}/>
        </Article>
    )
}

/**
 * @param {ArticleDataWrapper} dataWrapper
 * @param {String} selectedItemCategoryId
 * @return {JSX.Element}
 * @constructor
 */
function ArticleStackItems({ dataWrapper, selectedItemCategoryId }) {
    const language = useLanguage()
    const theme = useTheme()

    const filteredItems = dataWrapper.getOrderedItemsFilteredBy(selectedItemCategoryId)
    const refreshFlag = selectedItemCategoryId + "::" + language.getSelectedLanguage()?.id + "-" + theme.getSelectedTheme()?.id

    if(dataWrapper.categories?.length) {
        return (
            <Transitionable id={dataWrapper.uniqueId}
                            refreshFlag={refreshFlag}
                            delayBetweenItems={30}
                            animation={Transitionable.Animations.POP}
                            className={`article-stack-items`}>
                {filteredItems.map((itemWrapper, key) => (
                    <ArticleStackItem itemWrapper={itemWrapper}
                                      key={key}/>
                ))}
            </Transitionable>
        )
    }
    else {
        return (
            <div className={`article-stack-items`}>
                {filteredItems.map((itemWrapper, key) => (
                    <ArticleStackItem itemWrapper={itemWrapper}
                                      key={key}/>
                ))}
            </div>
        )
    }
}

/**
 * @param {ArticleItemDataWrapper} itemWrapper
 * @return {JSX.Element}
 * @constructor
 */
function ArticleStackItem({ itemWrapper }) {
    const Icon = technologyIcons[itemWrapper.label]
    const [pressed, setPressed] = useState(false)
    const release = useRef(null)
    useEffect(() => () => clearTimeout(release.current), [])

    function startPress(event) {
        if (event.pointerType === "mouse") return
        clearTimeout(release.current)
        setPressed(true)
    }

    function endPress(event) {
        if (event.pointerType === "mouse") return
        // A quick tap should still show the brand color. Scrolling cancels it immediately.
        clearTimeout(release.current)
        release.current = setTimeout(() => setPressed(false), 300)
    }
    return (
        <div className="article-stack-item" data-pressed={pressed || undefined}
             onPointerDown={startPress} onPointerUp={endPress}
             onPointerCancel={() => setPressed(false)}>
            {Icon ? (
                <div className="article-stack-item-avatar stack-logo" aria-hidden="true"
                     data-brand={itemWrapper.label}
                     style={{"--brand-color": itemWrapper.faIconStyle?.color}}>
                    <Icon/>
                    {Icon === SiPython && <Icon className="python-gold"/>}
                </div>
            ) : (
                <AvatarView src={itemWrapper.img} faIcon={itemWrapper.faIconWithFallback}
                            style={itemWrapper.faIconStyle} alt={itemWrapper.imageAlt}
                            className="article-stack-item-avatar"/>
            )}

            <div className={`article-stack-item-title`}
                dangerouslySetInnerHTML={{__html: itemWrapper.locales.title || itemWrapper.placeholder}}/>

            {itemWrapper.dateStartDisplayAsExperienceTime && (
                <div className={`article-stack-item-experience`}
                     dangerouslySetInnerHTML={{__html: itemWrapper.dateStartDisplayAsExperienceTime}}/>
            )}

            {itemWrapper.locales.text && (
                <div className={`article-stack-item-experience`}
                     dangerouslySetInnerHTML={{__html: itemWrapper.locales.text}}/>
            )}
        </div>
    )
}

const technologyIcons = {
    Express: SiExpress, HTML: SiHtml5, CSS: SiCss, JavaScript: SiJavascript,
    Python: SiPython, PostgreSQL: SiPostgresql, TypeScript: SiTypescript,
    React: SiReact, "Node.js": SiNodedotjs, Git: SiGit, SQL: FaDatabase,
    GitHub: SiGithub, Docker: SiDocker
}

export default ArticleStack
