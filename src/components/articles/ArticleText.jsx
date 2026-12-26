import "./ArticleText.scss"
import React, {useMemo, useState} from 'react'
import {FiCode, FiServer, FiDatabase, FiTool} from "react-icons/fi"
import {SiHtml5, SiCss, SiJavascript, SiReact, SiNodedotjs, SiExpress, SiPostgresql, SiGit, SiGithub, SiDocker} from "react-icons/si"
import Article from "/src/components/articles/base/Article.jsx"
import AvatarView from "/src/components/generic/AvatarView.jsx"

/**
 * @param {ArticleDataWrapper} dataWrapper
 * @param {Number} id
 * @return {JSX.Element}
 * @constructor
 */
function ArticleText({ dataWrapper, id }) {
    const [selectedItemCategoryId, setSelectedItemCategoryId] = useState(null)

    return (
        <Article id={dataWrapper.uniqueId}
                 type={Article.Types.SPACING_DEFAULT}
                 dataWrapper={dataWrapper}
                 className={`article-text`}
                 selectedItemCategoryId={selectedItemCategoryId}
                 setSelectedItemCategoryId={setSelectedItemCategoryId}>
            <ArticleTextItems dataWrapper={dataWrapper}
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
function ArticleTextItems({ dataWrapper, selectedItemCategoryId }) {
    const filteredItems = dataWrapper.getOrderedItemsFilteredBy(selectedItemCategoryId)

    return (
        <div className={`article-text-items`}>
            {filteredItems.map((itemWrapper, key) => (
                <ArticleTextItem itemWrapper={itemWrapper} 
                                      key={key}/>
            ))}
        </div>
    )
}

/**
 * @param {ArticleItemDataWrapper} itemWrapper
 * @return {JSX.Element}
 * @constructor
 */
function ArticleTextItem({ itemWrapper }) {
    const heart = itemWrapper.img?.endsWith("freelance-page-text-image.png")
    const portrait = itemWrapper.img?.endsWith("cover-page-text-image.png")
    const html = itemWrapper.locales.text || itemWrapper.placeholder
    const parts = useMemo(() => splitOverview(html), [html])

    return (
        <div className="article-text-item">
            <div className="overview-intro">
                <div dangerouslySetInnerHTML={{__html: parts?.intro ?? html}}/>
                {(heart || portrait) && <StickerColors heart={heart}/>}
                <AvatarView className={"article-text-avatar-view" + (heart ? " heart" : portrait ? " portrait" : "")}
                            src={itemWrapper.img}
                            style={itemWrapper.faIconStyle}
                            faIcon={itemWrapper.faIconWithFallback}
                            alt={itemWrapper.imageAlt}/>
            </div>
            {parts && <>
                <div dangerouslySetInnerHTML={{__html: parts.service}}/>
                <div className="technology-grid">
                    {parts.cards.map((card, i) => <TechnologyCard key={i} {...card} Icon={categories[i]}/>)}
                </div>
                <div dangerouslySetInnerHTML={{__html: parts.closing}}/>
            </>}
        </div>
    )
}

const categories = [FiCode, FiServer, FiDatabase, FiTool]
const logos = {
    HTML: SiHtml5, CSS: SiCss, JavaScript: SiJavascript, React: SiReact,
    "Node.js": SiNodedotjs, "Express.js": SiExpress, SQL: FiDatabase,
    PostgreSQL: SiPostgresql, Git: SiGit, GitHub: SiGithub, Docker: SiDocker
}

// The localized cover stores categories as adjacent h4 + p pairs.
// Render the original rich text intact if that structure changes.
function splitOverview(html) {
    if (!html?.includes("<h4>")) return null
    const doc = new DOMParser().parseFromString(html, "text/html")
    const nodes = [...doc.body.firstElementChild.children]
    const start = nodes.findIndex(node => node.matches("h4"))
    const service = nodes.findIndex(node => node.matches("h3"))
    if (service < 0 || start <= service) return null

    const cards = []
    let index = start
    while (cards.length < categories.length) {
        const heading = nodes[index++]
        const paragraph = nodes[index++]
        const tags = paragraph?.querySelector("br + bdi:last-child")
        if (!heading?.matches("h4") || !tags) return null
        const names = tags.textContent.split(" \u00b7 ")
        tags.previousElementSibling.remove()
        tags.remove()
        cards.push({title: heading.textContent, description: paragraph.innerHTML, names})
    }
    const fragment = (a, b) => nodes.slice(a, b).map(node => node.outerHTML).join("")
    return {intro: fragment(0, service), service: fragment(service, start), cards, closing: fragment(index)}
}

function TechnologyCard({Icon, title, description, names}) {
    return (
        <section className="technology-card">
            <h4><Icon aria-hidden="true"/>{title}</h4>
            <p dangerouslySetInnerHTML={{__html: description}}/>
            <div className="technology-tags">
                {names.map(name => {
                    const Logo = logos[name] || FiCode
                    return <bdi dir="ltr" key={name}><Logo aria-hidden="true"/>{name}</bdi>
                })}
            </div>
        </section>
    )
}

export default ArticleText

// These two PNGs have distinct green values for each flat fill. Interpolate
// between those values to retain the anti-aliased strokes at small sizes.
function colorTable(stops) {
    return [1, 3, 5].map(offset => {
        const channel = hex => parseInt(hex.slice(offset, offset + 2), 16)
        return Array.from({length: 256}, (_, value) => {
            const i = stops.findIndex(([level]) => level >= value)
            if (i === 0) return channel(stops[0][1]) / 255
            const [low, from] = stops[i - 1]
            const [high, to] = stops[i]
            const t = (value - low) / (high - low)
            return ((channel(from) * (1 - t) + channel(to) * t) / 255).toFixed(5)
        }).join(" ")
    })
}

const heartPalette = colorTable([[45, "#39332E"], [155, "#B5A18B"], [190, "#E4D7C6"], [255, "#FFF9F1"]])
const girlPalette = (fabric, hair, light) => colorTable([
    [45, "#302A29"], [88, fabric], [155, hair], [217, "#F3D7C2"], [255, light]
])
const headphones = girlPalette("#191817", "#AF9277", "#E1D2BF")
const hoodie = girlPalette("#51416D", "#AF9277", "#FFF9F1")
const cheeks = girlPalette("#191817", "#DFAC8E", "#FFF9F1")

function StickerLayer({colors, ...region}) {
    return (
        <feComponentTransfer in="levels" {...region}>
            <feFuncR type="table" tableValues={colors[0]}/>
            <feFuncG type="table" tableValues={colors[1]}/>
            <feFuncB type="table" tableValues={colors[2]}/>
        </feComponentTransfer>
    )
}

function StickerColors({heart}) {
    return (
        <svg width="0" height="0" style={{position: "absolute"}} aria-hidden="true">
            <defs>
                <filter id={heart ? "smile-colors" : "headset-colors"}
                        primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB"
                        x="0" y="0" width="1" height="1">
                    <feColorMatrix in="SourceGraphic" result="levels"
                                   values="0 1 0 0 0  0 1 0 0 0  0 1 0 0 0  0 0 0 0 1"/>
                    {heart ? <StickerLayer colors={heartPalette}/> : <>
                        {/* Headphones and hoodie share a fill, as do the hair and cheeks. */}
                        <StickerLayer colors={headphones} result="head"/>
                        <StickerLayer colors={hoodie} y=".60" height=".40" result="shirt"/>
                        <StickerLayer colors={cheeks} x=".324" y=".49" width=".308" height=".095" result="blush"/>
                        <feMerge>
                            <feMergeNode in="head"/>
                            <feMergeNode in="shirt"/>
                            <feMergeNode in="blush"/>
                        </feMerge>
                    </>}
                    <feComposite in2="SourceAlpha" operator="in"/>
                </filter>
            </defs>
        </svg>
    )
}
