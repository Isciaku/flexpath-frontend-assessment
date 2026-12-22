//Search interface: receives state and callbacks from Search.jsx through props

function SearchMenu({
    filterType,
    setFilterType,
    keyword,
    setKeyword,
    loading,
    error,
    results,
    handleSearch
})  {

return(
    <div className="row">
        <div className="col-5">
          <label htmlFor="filterType">Select data point to filter search by</label>
        
        {/*Controlled inputs send user selections back to the parent component*/}
          <select id="filterType" className="form-select w-50" value={filterType} onChange={(event) => setFilterType(event.target.value)}>
            <option value="gender">gender</option>
            <option value="operatingSystem">operatingSystem</option>
            <option value="model">model</option>
            <option value="behaviorclass">behaviorClass</option>
          </select>
        
        {/*Pressing Enter submits search */}
        <input type="search" id="keyword" className="form-control w-75 mt-4" placeholder="Search by keyword" value={keyword} onChange={(event) => setKeyword(event.target.value)} 
            onKeyDown={(event) => {
                if (event.key === "Enter" && !loading){
                    handleSearch();
                }
            }}
        />
        <button type="button" className="btn border form-control mt-3 w-75" onClick={handleSearch}>
            Search
        </button>
        <p className="mt-3">
            {loading
                ? "Loading..."
                : error
                  ? ""
                  : results.length === 0
                    ? "No Records To Display"
                    : `Displaying ${results.length} Records`}
        </p>
        </div>
      </div>
);

}

export default SearchMenu;