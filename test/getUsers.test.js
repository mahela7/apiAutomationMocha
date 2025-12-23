const assert = require("assert");

describe("GET /api/users - Positive Case", function () {
  it("Should return list of users", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/users",
      {
        headers: {
          Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiaWF0IjoxNzY2NDk5MTU5LCJleHAiOjE3NjY1MDI3NTl9.L48N4dsv1YP3jMPngaUVoCGUp1w13WlKP5ORcXK70wU",
          Accept: "application/json"
        }
      }
    );

    assert.strictEqual(response.status, 200);

    const body = await response.json();
    console.log(body);

    if (Array.isArray(body)) {
      assert.ok(body.length >= 0);
    } else if (Array.isArray(body.users)) {
      assert.ok(body.users.length >= 0);
    } else {
      assert.fail("Response does not contain user list");
    }
  });
});

