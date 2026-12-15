# Course Management API (Express + MongoDB + Mongoose + Router)

## Run
1. Atlas is already set up (cluster `pluto`, database user `Omar012`, your current IP allowed).
   - Open app.js and replace YOUR_PASSWORD in `uri` with the Omar012 password (standard mongodb:// string, used because mongodb+srv:// failed with a DNS queryTxt timeout)
   - Keep `/coursesDB` before the `?` (that is the database name)
   - If the password has special characters (@ : / # ?) it must be URL-encoded
   - If the connection times out later (new wifi / new IP), add your IP in Atlas -> Network Access
2. `npm install`
3. `node app.js`  ->  http://localhost:5000

## Endpoints (all under /courses)
| Method | URL            | What it does          |
|--------|----------------|-----------------------|
| POST   | /courses       | create a course       |
| GET    | /courses       | get all courses       |
| GET    | /courses/:id   | get one course        |
| PUT    | /courses/:id   | update a course       |
| DELETE | /courses/:id   | delete a course       |

## Sample data (send as JSON body in Postman, Content-Type: application/json)
```json
{ "title": "Intro to React", "description": "Learn React from scratch", "instructorName": "Mazen", "price": 49.99, "category": "Web Development" }
{ "title": "UI Basics", "description": "Design fundamentals", "instructorName": "Sara", "price": 29, "category": "Design" }
{ "title": "SEO 101", "description": "Rank on Google", "instructorName": "Ahmed", "price": 19.5, "category": "Marketing" }
```
Update example: PUT /courses/<id> with `{ "price": 39.99, "enrolledStudents": 5 }`
