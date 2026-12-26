import "./Separator.scss"
import React from 'react'

function Separator({ className = "" }) {
    return (
        <hr className={`separator ${className}`}>
        </hr>
    )
}

export default Separator