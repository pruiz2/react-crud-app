function SearchBar({ onSearch }) {

    function handleSubmit(e) {
        e.preventDefault();
        onSearch(e.target.elements.query.value);
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name="query" placeholder="Search movies..."/>
                <button type="submit">Search</button>
        </form>
    );

}

export default SearchBar