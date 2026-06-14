import request from "supertest";
import app from "../../../app";
import { closeDatabase } from "../../../database/connection";

describe("Auth", () => {
  const testUser = {
    name:     "Test User",
    email:    `test_${Date.now()}@example.com`,
    password: "password12345",
  };


  it("Registers a new user", async () => {
    const res = await request(app).post("/api/v1/auth/register").send(testUser);
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.email).toBe(testUser.email);
    expect(res.body.data.accessToken).toBeDefined();
  });

  it("rejects duplicate registration", async () => {
    const res = await request(app).post("/api/v1/auth/register").send(testUser);
    expect(res.status).toBe(409);
    expect(res.body.success).toBe(false);
  });

  it("rejects login for unverified user", async () => {
    const res = await request(app).post("/api/v1/auth/login").send({
      email:    testUser.email,
      password: testUser.password,
    });
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe("EMAIL_NOT_VERIFIED");
  });

  it("rejects invalid credentials", async () => {
    const res = await request(app).post("/api/v1/auth/login").send({
      email:    testUser.email,
      password: "wrongpassword",
    });
    expect(res.status).toBe(401);
  });
});


describe("Validation errors", () => {
  it("rejects register with invalid email", async () => {
    const res = await request(app).post("/api/v1/auth/register").send({
      name: "Test",
      email: "not-an-email",
      password: "password123",
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it("rejects register with short password", async () => {
    const res = await request(app).post("/api/v1/auth/register").send({
      name: "Test",
      email: `short_${Date.now()}@example.com`,
      password: "123",
    });
    expect(res.status).toBe(400);
  });

  it("rejects login for non-existent email without revealing it", async () => {
    const res = await request(app).post("/api/v1/auth/login").send({
      email: "nonexistent@example.com",
      password: "password123",
    });
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe("INVALID_CREDENTIALS");
  });
});

describe("Protected routes without token", () => {
  it("rejects /me without authorization header", async () => {
    const res = await request(app).get("/api/v1/auth/me");
    expect(res.status).toBe(401);
  });

  it("rejects /me with malformed token", async () => {
    const res = await request(app)
      .get("/api/v1/auth/me")
      .set("Authorization", "Bearer not-a-real-token");
    expect(res.status).toBe(401);
  });

  it("rejects logout without authorization header", async () => {
    const res = await request(app)
      .post("/api/v1/auth/logout")
      .send({ refreshToken: "whatever" });
    expect(res.status).toBe(401);
  });
});

describe("Forgot password (no enumeration)", () => {
  it("returns success even for non-existent email", async () => {
    const res = await request(app).post("/api/v1/auth/forgot-password").send({
      email: "doesnotexist@example.com",
    });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });
});

describe("Refresh token", () => {
  it("rejects an invalid refresh token", async () => {
    const res = await request(app).post("/api/v1/auth/refresh-token").send({
      refreshToken: "garbage-token",
    });
    expect(res.status).toBe(401);
  });
});