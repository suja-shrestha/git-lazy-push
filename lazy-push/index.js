#!/usr/bin/env node

const { execSync } = require('child_process');
const readline = require('readline');

const message = process.argv[2] || "Auto-save";

// Setup the interface to read from your keyboard
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// A helper function to ask questions using Promises (async/await)
const askQuestion = (query) => {
  return new Promise((resolve) => rl.question(query, resolve));
};

async function startLazyPush() {
  console.log("🚀 Starting Lazy Push...");

  try {
    // 1. Git Status
    console.log("👀 Checking status...");
    execSync('git status', { stdio: 'inherit' });

    // 2. Git Add
    console.log("📦 Adding files...");
    execSync('git add .', { stdio: 'inherit' });

    // 3. Git Commit
    console.log(`📝 Committing with message: "${message}"...`);
    execSync(`git commit -m "${message}"`, { stdio: 'inherit' });

    // 4. Git Pull (MANUAL CHECK)
    const answer = await askQuestion("❓ Do you want to pull latest changes first? (y/n): ");
    
    if (answer.toLowerCase() === 'y') {
      console.log("⬇️  Pulling latest changes...");
      try {
        execSync('git pull', { stdio: 'inherit' });
      } catch (err) {
        console.log("⚠️  Pull failed (maybe merge conflicts). Fixing locally...");
        // We don't stop the script here; we let you decide if you still want to push
      }
    } else {
      console.log("⏩ Skipping pull.");
    }

    // 5. Git Push
    console.log("☁️  Pushing to remote...");
    execSync('git push', { stdio: 'inherit' });

    console.log("✅ Done! Code pushed successfully.");

  } catch (error) {
    console.error("❌ Error: Something went wrong.");
  } finally {
    // Always close the reader, otherwise the script hangs forever
    rl.close();
  }
}

// Run the main function
startLazyPush();