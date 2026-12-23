We'll be setting up a Next.js project with Typescript. We'll call the repo: easy-store-metrics. The data we have is available in the Store Order History file which goes into the data/ directory in the repo. Add functions to retrieve each metric when asked for with a date range (start and end dates passed to the function as arguments).

@~/Documents/store_order_history.csv

Metrics:

- Sales over a period (from start to end date, minus the refunds within that period)
- Top products (by revenue, limited to top 5)
- Returned units (grouped by product, counting earlier orders outside the date range, which were returned within the range)
- Last week means the past week (Mon to Sun), for the week before the current one
- This month means: 1st of the month till today. If the month is not complete, we show that it's in progress through a label
- To find returns we filter by return_date
- Repeat customer rate, including orders before the range.
- Today is fixed at 27 Oct 2025 (the latest order date in the file)
- With today, last week would be 20-26 Oct 2025, this month would be 1-27 Oct 2025

create the repo, set up the functions and push it to a public github repo
