import "./app.css";
import Layout from "./components/Layout";
import MemberDetail from "./components/MemberDetail";
import MemberTable from "./components/MemberTable";
import SearchBar from "./components/SearchBar";


function App() {

    return <Layout>
        <SearchBar />
        <MemberTable />
        <MemberDetail />
    </Layout >
}

export default App;