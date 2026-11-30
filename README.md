# Assignmax (Milestone 3)

This project is derived from the assignment tracker created by Ryan Sobocienski and Danielle Forth. The goal is to add new features to the existing project, including a database, login/registration system, folders/folder items, and themes. Other features to come if time permits. 

## Setup

```bash
cd server
npm start
```

If running correctly, you should see:
```bash
DB connected through prisma
API running on http://localhost:3001
```

## Database

**Before running any commands, Prisma 7 must be installed using npm**

You should have a prisma folder containing a schema.prisma file; you’ll also receive a prisma.config.ts file. In the schema.prisma file, you will have a line that says datasource db, and underneath you should see the provider with your database provider. You can add tables under the database source.

**Once tables have been added:**

To initialize the database, run:

```bash
npx prisma migrate dev --name init
```

To generate the Prisma Client 

```bash
npx prisma generate
```
## Database Rationale

The main table of the database is the users table because most features on the web application will require an account to be used. With that in mind, the users-to-folders table is one-to-many, and the users-to-assignments table is also one-to-many. Assignments-to-folder_items is one-to-many, and folders-to-folder_items is a one-to-many connection as well. The primary key for all the tables in the database is id. We are thinking about adding more tables, but we are trying to get the basics down because of the SQLite and Prisma integration. We’re going to stay with the SQLite provider because it’s simple and aligns with our deadline. For a little security, we added a check function for some of the fields, like visibility and status in the assignments table. The goal is efficiency, security, and scalability. With the use of a database allows the server to be relieved of unnecessary use of space that could potentially limit the speed of the web application. It allows for easy filtering when looking at data with features like the SELECT function. It also allows for editing whole rows or columns of data, which is extremely helpful when working with large amounts of data. The applicaton will send data specfically defined in the authRouter.js file to a specifc table in the database, the table will then store the data specified to it, in return the applicaton will take the infromation placed from the table to display certain information when called upon.

## Security

**OWASP migration**

- Broken Access Control - We’re utilizing cookies because they come with an HttpOnly feature that prevents JavaScript attacks.
- Cryptographic Failures - We’re using password salting and hashing to make sure passwords are secure.
- Security Logging & Alerting Failures - Alerts will be more vague on user issues, specifically in authentication, to prevent attackers from knowing the exact cause of the error.
- 
**JWT expiration**

- JWT tokens expire after 7 days.
