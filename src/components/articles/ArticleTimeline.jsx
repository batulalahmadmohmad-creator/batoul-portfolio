import "./ArticleTimeline.scss"
import React, {useState} from 'react'
import Article from "/src/components/articles/base/Article.jsx"
import AvatarView from "/src/components/generic/AvatarView.jsx"
import {useFeedbacks} from "/src/providers/FeedbacksProvider.jsx"
import {useLanguage} from "/src/providers/LanguageProvider.jsx"
import {ArticleItemInfoForTimelines, ArticleItemInfoForTimelinesHeader, ArticleItemInfoForTimelinesPreviewFooter, ArticleItemInfoForTimelinesTagsFooter, ArticleItemInfoForTimelinesBody} from "/src/components/articles/partials/ArticleItemInfoForTimelines.jsx"

/**
 * @param {ArticleDataWrapper} dataWrapper
 * @param {Number} id
 * @return {JSX.Element}
 * @constructor
 */
function ArticleTimeline({ dataWrapper, id }) {
    const [selectedItemCategoryId, setSelectedItemCategoryId] = useState(null)

    return (
        <Article id={dataWrapper.uniqueId}
                 type={Article.Types.SPACING_DEFAULT}
                 dataWrapper={dataWrapper}
                 className={`article-timeline`}
                 selectedItemCategoryId={selectedItemCategoryId}
                 setSelectedItemCategoryId={setSelectedItemCategoryId}>
            <ArticleTimelineItems dataWrapper={dataWrapper}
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
function ArticleTimelineItems({ dataWrapper, selectedItemCategoryId }) {
    const filteredItems = dataWrapper.getOrderedItemsFilteredBy(selectedItemCategoryId)
    const isExperience = dataWrapper.sectionId === "experience"

    return (
        <ul className={isExperience ? "article-timeline-items article-timeline-experience" : "article-timeline-items"}>
            {filteredItems.map((itemWrapper, key) => (
                <ArticleTimelineItem itemWrapper={itemWrapper} 
                                     isExperience={isExperience}
                                     key={key}/>
            ))}

            <ArticleTimelineTrailingItem itemWrapper={null}/>
        </ul>
    )
}

/**
 * @param {ArticleItemDataWrapper} itemWrapper
 * @return {JSX.Element}
 * @constructor
 */
function ArticleTimelineItem({ itemWrapper, isExperience }) {
    const feedbacks = useFeedbacks()
    const language = useLanguage()
    const avatar = (
        <AvatarView src={itemWrapper.img}
                    faIcon={itemWrapper.faIcon}
                    style={itemWrapper.faIconStyle}
                    alt={itemWrapper.imageAlt}
                    className="article-timeline-item-avatar"/>
    )

    return (
        <li className={`article-timeline-item`}>
            {isExperience && itemWrapper.img ? (
                <button type="button"
                        className="article-timeline-image-preview"
                        aria-label={`${language.getString("open_gallery")} — ${itemWrapper.imageAlt}`}
                        aria-haspopup="dialog"
                        onClick={() => feedbacks.displayGallery([itemWrapper.img], "16:9", itemWrapper.imageAlt)}>
                    {avatar}
                </button>
            ) : avatar}

            <ArticleItemInfoForTimelines className={`article-timeline-item-content`}>
                <ArticleItemInfoForTimelinesHeader itemWrapper={itemWrapper}
                                                   dateInterval={true}/>

                <ArticleItemInfoForTimelinesBody itemWrapper={itemWrapper}/>

                <ArticleItemInfoForTimelinesTagsFooter itemWrapper={itemWrapper}/>
                {isExperience && <ArticleItemInfoForTimelinesPreviewFooter itemWrapper={itemWrapper}/>}
            </ArticleItemInfoForTimelines>
        </li>
    )
}

/**
 * @return {JSX.Element}
 * @constructor
 */
function ArticleTimelineTrailingItem() {
    return (
        <li className={`article-timeline-item article-timeline-item-trailing`}>
            <AvatarView className={`article-timeline-item-avatar`}/>
        </li>
    )
}

export default ArticleTimeline
