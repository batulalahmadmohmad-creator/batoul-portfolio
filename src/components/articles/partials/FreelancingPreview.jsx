import "./FreelancingPreview.scss"
import React, {useState} from "react"
import {useLanguage} from "/src/providers/LanguageProvider.jsx"

const controls = {
    ar: {desktop: "عرض الكمبيوتر", mobile: "عرض الموبايل", request: "جرّب الطلب", fix: "أصلح", undo: "تراجع"},
    de: {desktop: "Desktopansicht", mobile: "Mobilansicht", request: "Anfrage testen", fix: "Beheben", undo: "Zurück"},
    en: {desktop: "Desktop view", mobile: "Mobile view", request: "Try request", fix: "Fix", undo: "Undo"},
    es: {desktop: "Vista de escritorio", mobile: "Vista móvil", request: "Probar petición", fix: "Corregir", undo: "Deshacer"}
}

function BrowserPage({kind = "website", mobile = false}) {
    const heading = {website: "Studio", landing: "Launch", app: "Overview", maintenance: "Site check"}[kind]

    return (
        <div className={`web-demo-browser web-demo-browser-${kind}${mobile ? " web-demo-browser-mobile" : ""}`}
             aria-hidden="true">
            <div className="web-demo-chrome"><i/><i/><i/><span>.example</span></div>
            <div className="web-demo-page">
                <div className="web-demo-page-copy">
                    <strong>{heading}</strong>
                    <i/><i/>
                </div>
                <div className="web-demo-page-art"><i/><i/><i/></div>
            </div>
        </div>
    )
}

function FrontendDemo({labels}) {
    const [mobile, setMobile] = useState(false)

    return (
        <>
            <BrowserPage mobile={mobile}/>
            <div className="web-demo-controls">
                <button type="button" aria-label={labels.desktop} aria-pressed={!mobile} onClick={() => setMobile(false)}>
                    <i className="fa-solid fa-desktop" aria-hidden="true"/>
                </button>
                <button type="button" aria-label={labels.mobile} aria-pressed={mobile} onClick={() => setMobile(true)}>
                    <i className="fa-solid fa-mobile-screen" aria-hidden="true"/>
                </button>
            </div>
        </>
    )
}

function ApiDemo({labels}) {
    const [response, setResponse] = useState(false)

    return (
        <>
            <button type="button" className="web-demo-request" aria-label={labels.request + ": GET /demo"}
                    onClick={() => setResponse(true)}>
                <b>GET</b> /demo <i className="fa-solid fa-play" aria-hidden="true"/>
            </button>
            <output className="web-demo-output">
                {response && <><b>200 OK</b><code>{'{"items": 2}'}</code></>}
            </output>
        </>
    )
}

function DatabaseDemo() {
    const [selected, setSelected] = useState(null)

    return (
        <table className="web-demo-table">
            <thead><tr><th scope="col">ID</th><th scope="col">name</th></tr></thead>
            <tbody>
                {["Atlas", "Nova"].map((name, index) => (
                    <tr key={name}>
                        <td colSpan="2">
                            <button type="button" aria-pressed={selected === name} onClick={() => setSelected(name)}>
                                <span>0{index + 1}</span><span>{name}</span>
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

function DebugDemo({labels}) {
    const [fixed, setFixed] = useState(false)

    return (
        <>
            <div className="web-demo-file">demo.js</div>
            <output className={`web-demo-code ${fixed ? "web-demo-code-fixed" : ""}`}>
                <code>{fixed ? "return total;" : "return totl;"}</code>
            </output>
            <button type="button" className="web-demo-fix" onClick={() => setFixed(!fixed)}>
                {fixed ? labels.undo : labels.fix}
            </button>
        </>
    )
}

const demos = {frontend: FrontendDemo, api: ApiDemo, database: DatabaseDemo, debug: DebugDemo}

export default function FreelancingPreview({kind, slide = false}) {
    const {selectedLanguageId} = useLanguage()
    const Demo = demos[kind]

    return (
        <div className={`web-demo ${slide ? "web-demo-slide" : "web-demo-card"}`}
             dir="ltr" aria-hidden={slide || undefined}>
            {slide ? <BrowserPage kind={kind}/> : <Demo labels={controls[selectedLanguageId] || controls.en}/>}
        </div>
    )
}
