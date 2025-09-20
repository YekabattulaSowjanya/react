import React from 'react'

function BasicFigmaWithFakeApi() {
    return (
        <div style={{ width: "100%", display: "flex", flexDirection: "column", minHeight:"100vh"}}>
            <header style={{ width: "100%", background: '#333', color: "#fff", padding: "1rem", textAlign: "center"}}>
                <h1>Api Data</h1></header>
            <section>
                <nav>
                    <a href='/html'>Html</a> |
                    <a href='/css'>CSS</a> |
                    <a href='javascript'>Javascript</a>
                </nav>
                {/* <article>
            <p>I am sowjanya, great warrier</p>
            <p>Nice too meet you</p></article> */}
            </section>
            <div style={{ display: 'flex', flex: 1, width: "100%"  }}>
                <aside style={{ background: "#f4f4f4", width: "200px", padding: '2rem', flex: 1 }}>
                    <ul>
                        <li>HTML</li>
                        <li>CSS</li>
                        <li>Javascript</li>
                    </ul>
                </aside>
                <main style={{ flex: 1, padding: "1rem" }}><p>sowjanya, html, css, java script, react </p></main>
            </div>
            <footer>link here</footer>
        </div>
    )
}

export default BasicFigmaWithFakeApi
