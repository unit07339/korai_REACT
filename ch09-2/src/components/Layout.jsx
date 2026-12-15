import "./layout.css";
import MemberDetail from "./MemberDetail";
import MemberTable from "./MemberTable";
import SearchBar from "./SearchBar";

function Layout() {

    return <div className="layout">
        <div className="container">
            <header>
                <h1>회원 관리</h1>
                <SearchBar />
            </header>
            <main>
                <MemberTable />
                <MemberDetail />
            </main>
        </div>
    </div>

}

export default Layout;