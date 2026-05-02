import { Log } from "./index.js";

async function runTests() {
  console.log("Testing Logging Middleware...\n");

  try {
    const result = await Log("frontend", "info", "middleware", "Logging middleware initialized successfully");
    console.log("Test 1 PASSED - Info log:", JSON.stringify(result));
  } catch (error) {
    console.error("Test 1 FAILED:", error.message);
  }

  try {
    const result = await Log("frontend", "error", "component", "Failed to render notification card");
    console.log("Test 2 PASSED - Error log:", JSON.stringify(result));
  } catch (error) {
    console.error("Test 2 FAILED:", error.message);
  }

  try {
    await Log("frontend", "info", "handler", "This should fail");
    console.error("Test 3 FAILED - Should have thrown validation error");
  } catch (error) {
    console.log("Test 3 PASSED - Validation caught:", error.message);
  }

  console.log("\nAll tests complete.");
}

runTests();
