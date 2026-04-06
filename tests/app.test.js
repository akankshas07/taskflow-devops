const request = require("supertest");
const app = require("../app");

describe("Task API Tests", () => {

  test("GET /tasks should return all tasks", async () => {
    const res = await request(app).get("/tasks");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("POST /tasks should add a new task", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({
        name: "Test Task",
        status: "Pending"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe("Test Task");
  });

  test("POST /tasks should fail if data missing", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({});

    expect(res.statusCode).toBe(400);
  });

});