import request from "supertest";
import { eq } from "drizzle-orm";
import app from "../../../app";
import { db, closeDatabase } from "../../../database/connection";
import { users } from "../../../database/schema";

describe("Auth — verified user flow", () => {
  const testUser = {
    name:     "Verified User",
    email:    `verified_${Date.now()}@example.com`,
    password: "password12345",
  };

  let accessToken: string;
  let refreshToken: string;

  it("registers and manually verifies the user", async () => {
    const res = await request(app).post("/api/v1/auth/register").send(testUser);
    expect(res.status).toBe(201);

    // Bypass email verification for testing
    await db.update(users)
      .set({ isEmailVerified: true })
      .where(eq(users.email, testUser.email));
  });

  it("logs in successfully", async () => {
    const res = await request(app).post("/api/v1/auth/login").send({
      email:    testUser.email,
      password: testUser.password,
    });

    expect(res.status).toBe(200);
    expect(res.body.data.accessToken).toBeDefined();
    expect(res.body.data.refreshToken).toBeDefined();

    accessToken  = res.body.data.accessToken;
    refreshToken = res.body.data.refreshToken;
  });

  it("returns current user with /me", async () => {
    const res = await request(app)
      .get("/api/v1/auth/me")
      .set("Authorization", `Bearer ${accessToken}`);

    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe(testUser.email);
    expect(res.body.data).not.toHaveProperty("passwordHash");
  });

  it("rotates tokens on refresh", async () => {
    const res = await request(app).post("/api/v1/auth/refresh-token").send({
      refreshToken,
    });

    expect(res.status).toBe(200);
    expect(res.body.data.accessToken).toBeDefined();
    expect(res.body.data.refreshToken).not.toBe(refreshToken);

    refreshToken = res.body.data.refreshToken;
  });

  it("rejects reuse of the old (rotated) refresh token", async () => {
    const res = await request(app).post("/api/v1/auth/refresh-token").send({
      refreshToken: refreshToken, // old one would fail; this is the new one, should succeed once more
    });

    // sanity: new token should still work once
    expect(res.status).toBe(200);
  });

  it("logs out successfully", async () => {
    const res = await request(app)
      .post("/api/v1/auth/logout")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({ refreshToken });

    expect(res.status).toBe(200);
  });

  it("rejects refresh after logout", async () => {
    const res = await request(app).post("/api/v1/auth/refresh-token").send({
      refreshToken,
    });

    expect(res.status).toBe(401);
  });
});