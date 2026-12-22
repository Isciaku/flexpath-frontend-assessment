import { useState } from "react";

//Search Results: displays dataset records in a table and allows sorting by column
function SearchResults({ results} ){

    //Remember which column is selected and the sorting direction
    const [sortConfig, setSortConfig] = useState({
        key: null,
        direction: "asc"
    });

    //Changing the sort direction when a col header gets clicked
    function handleSort(field) {
        setSortConfig((previous) => ({
            key: field,
            direction:
                previous.key === field && previous.direction === "asc"
                    ? "desc"
                    : "asc"
        }));
    }

    //Copy the results so sorting doesn't change the original data
    const sortedResults = [...results];

    if (sortConfig.key !== null){
        sortedResults.sort((a,b) =>{
            const valueA = a[sortConfig.key];
            const valueB = b[sortConfig.key];
            //Compare numeric columns mathematically, not alphabetically
            if (typeof valueA === "number" && typeof valueB === "number"){
                return sortConfig.direction === "asc"
                    ? valueA - valueB
                    : valueB - valueA;
            }

            //sort alphabetical order
            const comparison = String(valueA).localeCompare(
                String(valueB),
                "en-US",
                { numeric: true, sensitivity: "base" }
            );

            return sortConfig.direction === "asc"
                ? comparison
                : -comparison;
        });
    }

    return (
        <table className = "table table-striped mt-4">
            {/* Generate column headers dynamically and make them clickable for sorting */}
            <thead>
                <tr>
                    {Object.keys(results[0]).map((field) => (
                        <th
                            key={field}
                            scope="col"
                            onClick={() => handleSort(field)}
                            aria-sort = {
                                sortConfig.key === field
                                    ? sortConfig.direction === "asc"
                                        ? "ascending"
                                        : "descending"
                                    : "none"
                            }
                        >
                            {field}
                            {sortConfig.key === field
                                ? sortConfig.direction === "asc"
                                    ? " ↑"
                                    : " ↓"
                                : ""}
                        </th>
                    ))}
                </tr>
            </thead>
            {/*Generate a row for every record in the sorted results*/}
            <tbody>
                {sortedResults.map((record, index) => (
                    <tr key={index}>
                        {Object.values(record).map((value, columnIndex) => (
                            <td key={columnIndex}>{value}</td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default SearchResults;