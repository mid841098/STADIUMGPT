export async function sendMessage(messages) {
  const response = await fetch("https://stadiumgpt-1.onrender.com/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messages,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to connect to the server.");
  }

  const data = await response.json();
  return data;
}