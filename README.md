## Getting Started

First, To run the development server:

Install the dependencies...

```bash
npm install
```
Then run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Design approach and tradeoffs.
- Following a hybrid rendering capabilities, some of the components are rendered on the server and some on the client depending on the data freshness requriments, where client side rendering is ideal for more fresh data.
- **Live search vs delayed search**. Live search would be the best to have feature but it would be too much slower than searching against a simple text value, this is because the search is done against each keystroke which means an API call per stroke which could potentially lead to very slow performance especially with huge data sources. 
- Drawer detail view instead of a modal or a full details page. This is because the drawer does away with the need for a full page reload and also allows for a better user experience, eliminating the need to navigate back and forth pages.

### How would you design and implement authentication? Consider security, scalability
and user experience.
- Authentication would depend on user and application needs.
- Custom backend with API handling user authentication and authorization.
- NextAuth.js for authentication and other providers like Firebase Auth.
- With any of the options chosen depending on requirements and security, there are various checks in place to ensure security of user data, these including password patterns and encryption, session management, rate limiting, etc. For this particular case I would chose a NextAuth because its a new site that does not have any user data and it is a simple site, so I would not need to worry about security.
- For scalability, I would use a serverless architecture, this would allow for a better user experience and also reduce the cost of hosting.

### How would you design a scalable and efficient search functionality? Consider both frontend and backend aspects, including indexing, performance optimization and potential third party services.
- Database optimization by employing database indexing techniques to improve query speeds and use scalable databases that can handle large datasets and high transaction volumes.
- Effective Use of Caching to store the results of frequently searched queries to reduce the need for repeated processing, speeding up responses for popular searches.
- Data Partitioning: By breaking down large datasets into smaller, more manageable chunks based on logical criteria (e.g., date, region), further optimizing query performance.
- Load Balancing: By distributing incoming search requests across multiple servers to prevent any single server from becoming a bottleneck, ensuring even workload distribution.
- On the frontend, I would not make search queries per keystroke, but rather wait for the user to stop typing for a certain amount of time and then make the query (debouncing the strokes).

### How would you monitor health and performance of the application/infrastructure, and what strategies would you implement for ongoing maintenance and updates?
- By using application monitoring tools like New Relic, datadog and any other, I would be able to monitor the health of the application and infrastructure, collect, analyze and visualize metrics and logs...
- I would setup alerts if not already setup for any of the metrics and logs, these would trigger notifications for when certain thresholds are reached or unusual patterns are observed
- Collecting and analyzing logs from the applications and the infrastructure would allow me to identify and fix issues and performance bottlenecks.
- For ongoing maintenance and updates, I would use a CI/CD pipeline to automate the deployment of new code changes.



## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
