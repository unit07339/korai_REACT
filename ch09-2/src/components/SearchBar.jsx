import "./searchBar.css";

function SearchBar() {

    return <fieldset className="search-bar">
        <label>
            이름
            <input type="text" name="name" />
        </label>
        <label>
            등급
            <select name="grade" id="">
                <option value="">전체</option>
                <option value="일반">일반</option>
                <option value="실버">실버</option>
                <option value="골드">골드</option>
                <option value="VIP">VIP</option>
            </select>
        </label>
        <button className="btn-search">조회</button>
        <button className="btn-reset">초기화</button>
    </fieldset>

}

export default SearchBar;