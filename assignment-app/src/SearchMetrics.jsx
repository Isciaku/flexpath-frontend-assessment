import { calculateMetrics } from "./calculateMetrics.js";

// Search Metrics: Displays four metric cards showing averages and medians from search results

function SearchMetrics({results}){

    //Defines the title, dataset field and  measurement unit for each card
    const metrics = [
  {
    title: "App Usage Time (min/day)",
    field: "App Usage Time (min/day)",
    unit: "Minutes"
  },
  {
    title: "Screen On Time (hours/day)",
    field: "Screen On Time (hours/day)",
    unit: "Hours"
  },
  {
    title: "Number of Apps Installed",
    field: "Number of Apps Installed",
    unit: "Apps"
  },
  {
    title: "Age",
    field: "Age",
    unit: "Years Old"
  }
];

return(
    <div className="row mt-4 gx-5">
    {metrics.map((metric) => {

        // Calculates the average and median for each metric using the search results
      const values = calculateMetrics(results, metric.field);

      return (
        <div className="col-md-3 mb-3" key={metric.field}>
          <div className="card h-100">
            <div className="card-body text-center px-2 py-3">
              <h5 className="card-title">{metric.title}</h5>

              <p>
                Average: {values.average.toLocaleString("en-US", {
                  maximumFractionDigits: 2
                })} {metric.unit}
              </p>

              <p className="mb-0">
                Median: {values.median.toLocaleString("en-US", {
                  maximumFractionDigits: 2
                })} {metric.unit}
              </p>
            </div>
          </div>
        </div>
      );
    })}
  </div>
)

}
export default SearchMetrics;