# Fejan Khan | Data Analyst Portfolio

[**View live portfolio**](https://fejankhann-dkgzykmlz-fejankhan5739-3462.vercel.app/) · [Resume](Fejan-Khan-Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/fejan-khan-8503642b5/) · [Streamlit](https://share.streamlit.io/user/fejan099)

I’m Fejan, an AI and Data Science undergraduate in Bhopal, India. I use SQL, Python, Excel and Power BI to investigate business questions. This portfolio brings together my café location analysis, an interactive SQL practice environment and my e-commerce internship at ApexPlanet.

## Featured projects

| CafeIntel | SQL Lab |
| --- | --- |
| ![CafeIntel dashboard comparing eight Bhopal locations](CafeIntel.jpg) | ![SQL Lab showing a customer ranking query and its results](SQLLab.jpg) |
| [Open app](https://cafeintel-ai.streamlit.app) · [Source code](https://github.com/fejan099/cafeintel) · [37-second demo](CafeIntel.mp4) | [Open app](https://sql-lab-hrcwvja4fnvqx33bxzkpbe.streamlit.app) · [Source code](https://github.com/fejan099/sql-lab) · [42-second demo](SQLLab.mp4) |

### CafeIntel · Where should a café open?

I compared eight Bhopal locations using seven weighted factors. **New Market ranked first at 85/100** because demand, footfall, accessibility, customer fit and projected profit outweighed its high rent and competition.

With a monthly rent ceiling of ₹80,000, **Hoshangabad Road** became the highest-ranked eligible location. The inputs are synthetic, so the results illustrate how a budget constraint changes a shortlist. Actual site selection would require local rent quotes and footfall measurements.

### SQL Lab · Who spent the most?

The portfolio includes **30 exercises across three levels** and six sample tables. To try the query below, open [Selected work](https://fejan-khan-analytics.broadboar256.chatgpt.site/#work), choose **Practice SQL** and paste it into the editor. Select **Run SQL** to see the three highest-spending customers.

```sql
SELECT c.CustomerName, ROUND(SUM(o.Amount), 2) AS total_spend
FROM Customers AS c
JOIN Orders AS o ON o.CustomerID = c.CustomerID
GROUP BY c.CustomerID, c.CustomerName
ORDER BY total_spend DESC, c.CustomerID
LIMIT 3;
```

In the sample data, Moroccan Spices leads with 916.50. The practice editor runs read-only SQLite queries in the browser and includes hints, solutions and result comparisons for each exercise.

## ApexPlanet · Data Analytics Internship

**1 October – 29 November 2026** · [Internship portfolio](https://github.com/fejan099/FEJAN-KHAN-DataAnalyst-Internship-Portfolio) · [Interactive dashboard](https://fejan-khan-analytics.broadboar256.chatgpt.site/#sales-preview)

| Task | What I worked on |
| --- | --- |
| [1. Data preparation](https://github.com/fejan099/ApexPlanet-Data-Analytics-Interns-hip) | Filled missing values, checked duplicate records and validated sales calculations. |
| [2. Exploratory analysis](https://github.com/fejan099/task-2-eda-business-intelligence) | Used Python and SQL to explore sales patterns and product performance. |
| [3. Power BI dashboard](https://github.com/fejan099/Task-3-Deep-Drive-Analysis-Interactive-Dashboarding) | Compared categories and cities using sales, orders, customers and average order value. |
| [4. Statistical analysis](https://github.com/fejan099/ApexPlanet-Task4-Data-Storytelling) | Compared margins across discount groups using Welch’s two-sample t-test. |
| [5. Capstone](https://github.com/fejan099/ApexPlanet-Task5-Capstone-Presentation) | Presented findings and recommended how to evaluate promotions. |

**Key finding.** Average profit margin was 17.03% for orders discounted by 0–5% and 13.97% for orders discounted by 10–20%. The 3.06 percentage-point gap warrants a closer look at product mix and volume before changing discount policy.

The two sales totals come from separate datasets with overlapping dates. Adding them or calculating growth between them would be misleading.

| Dataset | Period | Records | Sales |
| --- | --- | ---: | ---: |
| Task 3 · E-commerce dashboard | 1 Jan 2025 – 1 Jan 2026 | 1,000 | ₹139.40M |
| Task 4 · Discount and margin study | Jan 2024 – Dec 2025 | 1,200 | ₹71.40M |

[Internship report](ApexPlanet-Report.pdf) · [Capstone slides](ApexPlanet-Capstone.pdf) · [Completion certificate](ApexPlanet-Certificate.pdf) · [Verified credentials](https://fejan-khan-analytics.broadboar256.chatgpt.site/#credentials)

## Run the portfolio locally

This repository contains the static portfolio, including the browser-based SQL editor. The Python source for each Streamlit app is linked above.

1. Clone this repository or extract the ZIP.
2. Open a terminal in the folder containing `index.html`.
3. Start a local server with Python 3.

```bash
python -m http.server 8000 --bind 127.0.0.1
```

On Windows, you can use `py` in place of `python`. Open [localhost:8000](http://localhost:8000/) in your browser. Serving the files over HTTP allows the SQL editor to load its Web Worker. No build step or external database is required.

## Repository guide

| Files | Purpose |
| --- | --- |
| `index.html` | Page layout, styles, project galleries, dashboard and contact form |
| `lab.js`, `exercises.js` | Practice interface, questions, hints and reference answers |
| `engine.js`, `lab-data.js` | Query execution in a Web Worker and sample data |
| `sql-asm.js` | Bundled SQLite engine from sql.js, included with its [license](sql-js-LICENSE.txt) |
| JPG, MP4 and PDF files | Profile photo, screenshots, recorded demos, resume and internship documents |

Keep the files together at the repository root so the relative links work. The contact form opens a draft in the visitor’s email app or Gmail. The visitor reviews and sends the message.
