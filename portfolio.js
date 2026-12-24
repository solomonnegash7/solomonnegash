// Edit this file to personalize the site. Use complete https:// links.
const capstone = "https://github.com/solomonnegash7/SQL-project-1";

const portfolio = {
  name: "Solomon Negash",
  role: "Data Analyst",
  bio: "I use SQL and data visualization to explore customer behavior, track business performance, and help teams make decisions.",
  github: "https://github.com/solomonnegash7",
  linkedin: "https://www.linkedin.com/in/solomon-negash-ba0a36457/",
  resume: "",   // Paste a viewer link to your Google Docs resume here.
  email: "",    // Optional public contact address.
  invite: "Have a project in mind or a question about my work? Let’s connect.",
  // Each project can use its own repo URL. Art options: trend, clusters, bars.
  projects: [
    {
      title: "Store revenue analysis",
      description: "Compare rental revenue across stores by tracing each payment back to the location that supplied the film.",
      tags: ["SQL", "Joins", "Aggregation"],
      art: "trend", repo: capstone,
      detail: "Which store earned the most? This example groups payments by the store that owns the rented copy. It counts only payments tied to a rental.",
      sql: `SELECT i.store_id, SUM(p.amount) AS revenue
FROM payment AS p
JOIN rental AS r USING (rental_id)
JOIN inventory AS i USING (inventory_id)
GROUP BY i.store_id
ORDER BY revenue DESC;`
    },
    {
      title: "Customer spending patterns",
      description: "Identify customers who spend more than average and rank them by their total rental payments.",
      tags: ["SQL", "CTEs", "Subqueries"],
      art: "clusters", repo: capstone,
      detail: "Who spends more than the average customer? Starting with the customer table keeps people with no payments in the average.",
      sql: `WITH totals AS (
  SELECT c.customer_id,
         COALESCE(SUM(p.amount), 0) AS spend
  FROM customer AS c
  LEFT JOIN payment AS p USING (customer_id)
  GROUP BY c.customer_id
)
SELECT customer_id, spend
FROM totals
WHERE spend > (SELECT AVG(spend) FROM totals)
ORDER BY spend DESC;`
    },
    {
      title: "Film demand by category",
      description: "Find the most rented films in each genre, counting rentals across all copies and retaining ties.",
      tags: ["SQL", "Window functions"],
      art: "bars", repo: capstone,
      detail: "Which films lead each category? Ranking within each genre keeps a popular category from dominating the entire list.",
      sql: `WITH ranked AS (
  SELECT c.name AS genre, f.title,
         COUNT(*) AS rentals,
         RANK() OVER (
           PARTITION BY c.category_id
           ORDER BY COUNT(*) DESC
         ) AS position
  FROM rental r
  JOIN inventory i USING (inventory_id)
  JOIN film f USING (film_id)
  JOIN film_category fc USING (film_id)
  JOIN category c USING (category_id)
  GROUP BY c.category_id, c.name, f.film_id, f.title
)
SELECT genre, title, rentals
FROM ranked
WHERE position = 1
ORDER BY genre, title;`
    }
  ],
  skills: [
    ["Data Analysis", "Excel, Power BI and Tableau for comparing revenue, tracking customer spending and analyzing demand"],
    ["Programming", "Python, SQL queries, conditional logic, subqueries and window functions"],
    ["Data & Databases", "SSMS, PostgreSQL, relational table design, joins, record updates and handling missing values"],
    ["IT & Systems", "Networking, troubleshooting, version control with GitHub and website deployment with GitHub Pages"]
  ],
  experience: [
    { role: "DVD Rental Database", organization: "SQL capstone project", dates: "Project experience",
      description: "The capstone covers the rental process from customer registration to payment, then uses those records to answer questions about sales and inventory." }
  ]
};
