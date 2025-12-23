const assert = require("assert");

describe("POST /api/add-user", function () {

  describe("Positive Case", function () {
    it("Should successfully add new user", async function () {
      const response = await fetch(
        "https://belajar-bareng.onrender.com/api/add-user",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiaWF0IjoxNzY2NDk5MTU5LCJleHAiOjE3NjY1MDI3NTl9.L48N4dsv1YP3jMPngaUVoCGUp1w13WlKP5ORcXK70wU"
          },
          body: JSON.stringify({
            username: "user_test_" + Date.now(),
            age: 25
          })
        }
      );

      const body = await response.json();

      assert.strictEqual(response.status, 201);
      assert.ok(body.message);
    });
  });

  describe("Negative Case", function () {

    it("Should fail when username is missing", async function () {
      const response = await fetch(
        "https://belajar-bareng.onrender.com/api/add-user",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiaWF0IjoxNzY2NDk5MTU5LCJleHAiOjE3NjY1MDI3NTl9.L48N4dsv1YP3jMPngaUVoCGUp1w13WlKP5ORcXK70wU"
          },
          body: JSON.stringify({
            age: 20
          })
        }
      );

      assert.strictEqual(response.status, 400);
});

    it("Should fail when age is missing", async function () {
      const response = await fetch(
        "https://belajar-bareng.onrender.com/api/add-user",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiaWF0IjoxNzY2NDk5MTU5LCJleHAiOjE3NjY1MDI3NTl9.L48N4dsv1YP3jMPngaUVoCGUp1w13WlKP5ORcXK70wU"
          },
          body: JSON.stringify({
            username: "user_no_age"
          })
        }
      );

      assert.strictEqual(response.status, 400);
    });

  });

});