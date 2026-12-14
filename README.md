# LMS Course

Creative exam project: entity **Course** in an LMS.

## Parts
- **Java application** (`src/main/java/lms`): CRUD for `Course` using the Repository Pattern.
  `CourseRepository` is an interface with two implementations:
  `PostgresCourseRepository` and `MongoCourseRepository`.
  The database is chosen in one place: a command-line argument (`postgres` or `mongo`).
- **Web application** (`web/`): Node.js + Express REST API (PostgreSQL) and an HTML/CSS/JS interface.

## REST API
| Method | URL | Action | Success code |
|---|---|---|---|
| GET | /items | list courses | 200 |
| GET | /items/:id | one course | 200 |
| POST | /items | create | 201 |
| PUT | /items/:id | update | 200 |
| DELETE | /items/:id | delete | 200 |

Errors: 400 invalid data, 404 not found, 500 server error.

## Run
1. Create the database `lms_db` and the table `courses (id, title, description, credits, instructor)` in PostgreSQL.
2. Java: open the project in IntelliJ IDEA, run `Main`.
3. Web: `cd web`, `npm install`, `node server.js`, open http://localhost:3000