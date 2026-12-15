import { children } from "react";
import "./layout.css";

function Layout({ SearchBar, children}) {

    return <div className="layout">
        <div className="container">
            <header>
                <h1>회원 관리</h1>
                {SearchBar}
            </header>
            <main>
                {children}
            </main>
        </div>
    </div>

}

export default Layout;