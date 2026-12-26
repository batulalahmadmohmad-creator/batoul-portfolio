import "./LayoutImageCache.scss"
import React from 'react'
import {useUtils} from "/src/hooks/utils.js"

function LayoutImageCache({ profile, settings }) {
    const utils = useUtils()

    const imagesToCache = [
        profile.profileCardLogoUrl,
        profile.profileCardLogoUrlLight,
        profile.profilePictureUrl
    ]

    const settingsImagesToCache = settings.imagesToCache || []
    for(const image of settingsImagesToCache) {
        imagesToCache.push(image)
    }

    for(const language of settings.supportedLanguages) {
        imagesToCache.push(language.flagUrl)
    }

    const filtered = [...new Set(imagesToCache)].filter(image => image && !image.includes('{theme}'))

    return (
        <div className={`layout-image-cache`}>
            {filtered.map((src, key) => (
                <img key={key}
                     src={utils.file.resolvePath(src)}
                     className={`cache-image`}
                     alt={`Preloaded image ${key + 1}`}
                     aria-hidden="true"/>
            ))}
        </div>
    )
}

export default LayoutImageCache