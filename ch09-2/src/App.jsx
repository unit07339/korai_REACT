import { useState } from "react";
import "./app.css";
import Layout from "./components/Layout";
import MemberDetail from "./components/MemberDetail";
import MemberTable from "./components/MemberTable";
import SearchBar from "./components/SearchBar";


function App() {

    const EMPTY_FORM = {
        memberId: "",
        name: "",
        gender: "M",
        grade: "",
        phone: "",
        joinDate: "",
        sms: false,
    };

    const EMPTY_SEARCH = {
        name: "",
        grade: ""
    };

    const [memberObj, setMemberObj] = useState({
        lastId: 5,
        members: [
            {
                id: 1,
                memberId: "hong01",
                name: "홍길동",
                gender: "M",
                grade: "VIP",
                phone: "010-1234-5678",
                joinDate: "2023-02-14",
                sms: true,
            },
            {
                id: 2,
                memberId: "kim_yj",
                name: "김유진",
                gender: "F",
                grade: "골드",
                phone: "010-2222-3333",
                joinDate: "2024-05-03",
                sms: false,
            },
            {
                id: 3,
                memberId: "lee77",
                name: "이도현",
                gender: "M",
                grade: "일반",
                phone: "010-7777-8888",
                joinDate: "2025-09-21",
                sms: true,
            },
            {
                id: 4,
                memberId: "park_sa",
                name: "박서아",
                gender: "F",
                grade: "실버",
                phone: "010-4545-1212",
                joinDate: "2025-11-30",
                sms: true,
            },
            {
                id: 5,
                memberId: "choi9",
                name: "최민준",
                gender: "M",
                grade: "골드",
                phone: "010-9090-1010",
                joinDate: "2026-03-08",
                sms: false,
            },
        ],
    });

    const [searchForm, setSearchForm] = useState(EMPTY_SEARCH);
    const [searchCond, setSearchCond] = useState(EMPTY_SEARCH);
    const [mode, setMode] = useState("view");
    const [form, setForm] = useState(EMPTY_FORM);
    const [checkedIds, setCheckedIds] = useState([]);


    const filteredMembers = memberObj.members.filter(member =>
        member.name.includes(searchCond.name) &&
        (searchCond.grade === "" || member.grade === searchCond.grade)
    );

    console.log(searchForm);

    const handleSearchOnClick = () => {
        setSearchCond({
            name: searchForm.name.trim(),
            grade: searchForm.grade
        })
    }

    const handleSearchResetOnClick = () => {
        setSearchForm(EMPTY_SEARCH);
        setSearchCond(EMPTY_SEARCH);
    }
    





    return <Layout SearchBar={<SearchBar searchForm={searchForm} setSearchForm={setSearchForm} onSearch={handleSearchOnClick} onReset={handleSearchResetOnClick} />}>
        <MemberTable memberObj={memberObj} totalCount={memberObj.members.length} members={filteredMembers} />
        <MemberDetail />
    </Layout >
}

export default App;