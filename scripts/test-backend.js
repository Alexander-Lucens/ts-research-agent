async function testAgent() {
  console.log("🚀 Sending request to Agent...");

  try {
    const response = await fetch('http://localhost:3000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [
          { role: 'user', content: 'Find the current price of Bitcoin and tell me if it is up or down today.' }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`Server Error: ${response.status} ${response.statusText}`);
    }

    console.log("✅ Connection established! Reading stream...\n");

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value);
      process.stdout.write(chunk); 
    }

    console.log("\n\n🎉 Stream finished.");

  } catch (error) {
    console.error("❌ Error:", error.message);
    console.log("💡 Hint: Make sure your server is running with 'npm run dev'");
  }
}

testAgent();
