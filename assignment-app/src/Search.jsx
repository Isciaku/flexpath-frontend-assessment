import { useState } from "react";
import SearchMetrics from "./SearchMetrics.jsx";
import SearchResults from "./SearchResults.jsx";
import SearchMenu from "./SearchMenu.jsx";

// Main Search Page: manages search requests, state and the display of the results

function Search({results, setResults}){
    //Tracks the filter, keyword, loading status and search errors
    const [filterType, setFilterType] = useState("gender");
    const [keyword, setKeyword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    //Request matching records from the backend and update search results
    async function handleSearch(){
        console.log("Searching for:", keyword);
        console.log("Filter:", filterType);
        setLoading(true);
        setError("");

        try{
            const response = await fetch(
                `/api/data/search?filterType=${filterType}&keyword=${encodeURIComponent(keyword)}`
            );
            
            if (!response.ok){
                throw new Error(`HTTP error: ${response.status}`);
            }

            const data = await response.json();
            setResults(data);
            console.log(data);
        } catch(error){
            console.error(error);
            setError("Unable to load search results. Please try again.");
        } finally{
            setLoading(false);
        }
  }
  return (

    <div className="container mt-4">
      <SearchMenu
        filterType={filterType}
        setFilterType={setFilterType}
        keyword={keyword}
        setKeyword={setKeyword}
        loading={loading}
        error={error}
        results={results}
        handleSearch={handleSearch}
      />

  {/*Keep metric cards visible while loading. Only update them when new results arrive. */}
  {!error && results.length > 0 && (
    <SearchMetrics results={results} />   
  )}


  {error && (
    <p className="text-danger mt-3">
      {error}
    </p>
  )}


  {/*Displaying loading message while loading is "True"*/}
  {loading && (
    <p className="mt-3">Loading Records...</p>
  )}

  {/*Hide previous results while loading new search results*/}
  {!loading && !error && results.length > 0 && (   
    <SearchResults results={results} />
  )}

    </div>
  );
}

export default Search;
