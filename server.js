console.log("OK")


// QUESTION (1).

// (A). Real-World Backend Responsibility Mapping
// 1. Authentication and Authorization

// Only authenticated users should be allowed to submit reviews, and role-based permissions ensure that moderators can manage reviews while regular users cannot.

// 2. Database Management

// The system needs a database to store product reviews, ratings, user information, and review statuses so that data can be retrieved and updated efficiently.

// 3. Input Validation

// Review comments and ratings must be validated to prevent invalid data, empty submissions, or malicious content from entering the system.

// 4. Business Logic Implementation

// The backend must enforce rules such as allowing only one review per user per product and updating review status when moderators approve or hide reviews.

// 5. API Development

// The backend should provide endpoints for creating, viewing, approving, and hiding reviews so that the frontend can interact with the review system.

// Authentication and Authorization – Ensures only logged-in users can submit reviews and only moderators can manage them.


// QUESTION (2).
// 2. GRIT in a Production Outage

// When the API starts timing out, a determined backend engineer would first monitor system metrics and logs to identify where the slowdown is occurring. Next, they would investigate possible bottlenecks such as database queries, server resources, or overloaded endpoints caused by the sudden traffic increase. They would also test solutions in a controlled manner, such as optimizing queries, scaling resources, or enabling caching, while continuously monitoring performance. Giving up would leave users unable to access the service, resulting in lost customers and revenue. Applying a quick workaround without finding the root cause could temporarily hide the issue and lead to even bigger failures later when traffic increases again.

// QUESTION (3).
// 3.Debugging a Variable & Type Casting Mistake.
// A. What is the actual output and why?
// let totalSales = "250";
// let itemsSold = 10;
// let result = totalSales + itemsSold;

// console.log(result);

// Output: 25010

// Why?

// TotalSales is a string ("250"), while itemsSold is a number (10). When the + operator is used with a string, JavaScript converts the number to a string and joins them together (string concatenation), producing "25010".

// B. Two correct implementations that produce 260

// 1. Explicit Type Conversion:

// let totalSales = "250";
// let itemsSold = 10;

// let result = Number(totalSales) + itemsSold;

// console.log(result);
// Output: 260

// 2. Implicit Coercion Trick

// let totalSales = "250";
// let itemsSold = 10;

// let result = +totalSales + itemsSold;

// console.log(result);
// Output :  260

// C. Which approach is preferred?

// The explicit conversion using Number() is usually preferred in backend applications because it is clearer and easier to understand. When dealing with user input, explicit conversion makes the code more readable and reduces the chance of unexpected type-related bugs.


// QUESTION (4).
//  1. getUserAndUpdateBalance()
//  * Violated Principle:*CQS* (Command-Query Separation)
//  * Why:It violates CQS because it simultaneously performs a query (retrieving user data) and a command (modifying the account balance) in a single function rather than separating them.

// 2. Same validation logic copy-pasted in 15 different files
//  * Violated Principle:** **DRY** (Don't Repeat Yourself)
//  * Why:It violates DRY because duplicating the same code across multiple files creates redundancy and makes the system incredibly difficult to maintain or update.
// 3. A class that handles database queries, generates PDFs, and sends SMS notifications
//  * Violated Principle:*SoC* (Separation of Concerns)
//  * Why:It violates SoC because it mixes three completely unrelated responsibilities into one class instead of modularizing them into distinct sections.
// 4. Adding a full recommendation engine to a to-do list app because "it might be useful in the future"
//  * Violated Principle:*YAGNI* (You Aren't Gonna Need It)
//  * Why:It violates YAGNI because it wastes time and adds unnecessary complexity by implementing a major feature based on a hypothetical future requirement.
// 5. Using a 100-line recursive function with nested conditionals when a simple loop would work
//  * Violated Principle:*KISS* (Keep It Simple, Stupid)
//  * Why:It violates KISS because it unnecessarily overcomplicates the logic and makes the code harder to read, when a much simpler loop could achieve the exact same result.