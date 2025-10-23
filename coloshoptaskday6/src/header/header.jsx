import "./header.css"



function Head() {
    return <div className="main">
        <nav className="navbar">
            <div><p>free shipping on all u.s orders over $50</p></div>
            <div className="con1">
                <p>USD</p>
                <p>English</p>
                <p>My Account</p>
            </div>
        </nav>

        <nav className="nav-bar">
            <div style={{width:"100%",display:"flex",padding:"0.4rem"}}>
                <span style={{color:"black" }}>COLO</span>
                <span style={{color:"red" }}>SHOP</span>
            </div>
            <div className="con3">
                <span>HOME</span>
               <span>SHOP</span>
               <span>PROMOTION</span>
                <span>PAGES</span>
               <span>BLOG</span>
                <span>CONTACT</span>
            </div>
        </nav>

    </div>
}
export default Head;