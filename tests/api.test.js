const request = require("supertest");
const app = require("../src/app");

describe("Auth Endpoints", () => {
  it("should register a new user", async () => {
    const res = await request(app).post("/api/auth/register").send({
      email: `test-${Date.now()}@pulse.dev`,
      name: "Test User",
      password: "securepass123",
    });

    expect(res.status).toBe(201);
    expect(res.body.data.user).toHaveProperty("id");
    expect(res.body.data).toHaveProperty("token");
    expect(res.body.error).toBeNull();
  });

  it("should reject invalid email", async () => {
    const res = await request(app).post("/api/auth/register").send({
      email: "not-an-email",
      name: "Bad Email",
      password: "securepass123",
    });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Validation failed");
  });

  it("should reject short passwords", async () => {
    const res = await request(app).post("/api/auth/register").send({
      email: "short@pulse.dev",
      name: "Short Pass",
      password: "123",
    });

    expect(res.status).toBe(400);
  });

  it("should reject unauthenticated access to /me", async () => {
    const res = await request(app).get("/api/auth/me");
    expect(res.status).toBe(401);
  });
});

describe("Activity Endpoints", () => {
  it("should reject unauthenticated requests", async () => {
    const res = await request(app).get("/api/activities");
    expect(res.status).toBe(401);
  });
});

describe("Health Check", () => {
  it("should return ok", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});
