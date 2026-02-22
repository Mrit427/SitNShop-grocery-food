import React, { useState, useEffect, useRef } from "react";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { text: "হ্যালো! SitNShop এ আপনাকে স্বাগতম। আমি আপনাকে কীভাবে সাহায্য করতে পারি?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  // অটোমেটিক মেসেজের নিচে স্ক্রল করার জন্য
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    // ১. আপনার দেওয়া API Key
    const apiKey = "AIzaSyBhn0otq4Lg5IYZAK1Vf3g6KWgJscltj2U"; 

    const userMessage = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      // ২. এপিআই কল (v1beta এবং gemini-1.5-flash এর সঠিক পাথ)
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: input }] }],
          }),
        }
      );

      const data = await response.json();
      
      // ৩. ডাটা প্রসেসিং এবং এরর হ্যান্ডলিং
      if (data.candidates && data.candidates[0].content.parts[0].text) {
        const botText = data.candidates[0].content.parts[0].text;
        setMessages((prev) => [...prev, { text: botText, sender: "bot" }]);
      } else if (data.error) {
        // যদি মডেল না পাওয়া যায়, তবে ব্যাকআপ হিসেবে 'gemini-pro' ট্রাই করা যেতে পারে
        console.error("API Error:", data.error.message);
        setMessages((prev) => [...prev, { text: "Error: " + data.error.message, sender: "bot" }]);
      }
    } catch (error) {
      console.error("Connection Error:", error);
      setMessages((prev) => [...prev, { text: "দুঃখিত, কানেকশনে সমস্যা হচ্ছে।", sender: "bot" }]);
    } finally {
      setLoading(false);
    }
  };

  // --- ইনলাইন স্টাইলস (CSS ফাইলের প্রয়োজন নেই) ---
  const styles = {
    container: { position: "fixed", bottom: "25px", right: "25px", zIndex: 1000, fontFamily: "'Segoe UI', Roboto, sans-serif" },
    toggleBtn: { width: "60px", height: "60px", borderRadius: "50%", backgroundColor: "#ff4d4d", color: "white", border: "none", fontSize: "28px", cursor: "pointer", boxShadow: "0 4px 15px rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s ease" },
    window: { width: "330px", height: "480px", backgroundColor: "#fff", borderRadius: "15px", boxShadow: "0 10px 30px rgba(0,0,0,0.2)", display: "flex", flexDirection: "column", position: "absolute", bottom: "80px", right: "0", overflow: "hidden", animation: "slideUp 0.3s ease" },
    header: { background: "linear-gradient(135deg, #ff4d4d, #d63031)", color: "white", padding: "15px", textAlign: "center", fontSize: "16px", fontWeight: "bold" },
    body: { flex: 1, padding: "15px", overflowY: "auto", background: "#f8f9fa", display: "flex", flexDirection: "column", gap: "10px" },
    userBubble: { alignSelf: "flex-end", background: "#ff4d4d", color: "white", padding: "10px 14px", borderRadius: "15px 15px 0 15px", maxWidth: "80%", fontSize: "14px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" },
    botBubble: { alignSelf: "flex-start", background: "#ffffff", color: "#333", padding: "10px 14px", borderRadius: "15px 15px 15px 0", maxWidth: "80%", fontSize: "14px", border: "1px solid #eee", boxShadow: "0 2px 5px rgba(0,0,0,0.05)" },
    footer: { padding: "12px", display: "flex", background: "#fff", borderTop: "1px solid #f0f0f0" },
    input: { flex: 1, border: "1px solid #ddd", borderRadius: "20px", padding: "10px 15px", outline: "none", fontSize: "14px" },
    sendBtn: { background: "none", border: "none", color: "#ff4d4d", fontSize: "22px", marginLeft: "10px", cursor: "pointer" }
  };

  return (
    <div style={styles.container}>
      {/* টগল বাটন */}
      <button 
        style={styles.toggleBtn} 
        onClick={() => setIsOpen(!isOpen)}
        onMouseOver={(e) => e.target.style.transform = "scale(1.1)"}
        onMouseOut={(e) => e.target.style.transform = "scale(1)"}
      >
        {isOpen ? "×" : "💬"}
      </button>

      {/* চ্যাট উইন্ডো */}
      {isOpen && (
        <div style={styles.window}>
          <div style={styles.header}>SitNShop Assistant</div>
          <div style={styles.body}>
            {messages.map((msg, index) => (
              <div key={index} style={msg.sender === "user" ? styles.userBubble : styles.botBubble}>
                {msg.text}
              </div>
            ))}
            {loading && <div style={styles.botBubble}>টাইপ করছি...</div>}
            <div ref={chatEndRef} />
          </div>
          <div style={styles.footer}>
            <input
              style={styles.input}
              placeholder="মেসেজ লিখুন..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            />
            <button style={styles.sendBtn} onClick={handleSendMessage} disabled={loading}>
              ➤
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;