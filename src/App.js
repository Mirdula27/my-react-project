import React, { useState, useEffect } from "react";

function App() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedContacts = JSON.parse(localStorage.getItem("contacts"));
    if (savedContacts) setContacts(savedContacts);
  }, []);

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const addContact = () => {
    if (name && phone) {
      setContacts([...contacts, { name, phone }]);
      setName("");
      setPhone("");
    }
  };

  const deleteContact = (index) => {
    setContacts(contacts.filter((_, i) => i !== index));
  };

  const bgColor = darkMode ? "#1e1e1e" : "#eef2f7";
  const cardColor = darkMode ? "#2c2c2c" : "white";
  const textColor = darkMode ? "white" : "black";

  return (
    <div style={{ background: bgColor, minHeight: "100vh", color: textColor }}>

      {/* HEADER */}
      <div style={{
        background: darkMode ? "#333" : "#4a90e2",
        padding: "20px",
        textAlign: "center",
        fontSize: "24px",
        fontWeight: "bold"
      }}>
        📱 Contact Manager

        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            marginLeft: "20px",
            padding: "5px 10px",
            border: "none",
            borderRadius: "5px"
          }}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      {/* FORM */}
      <div style={{
        background: cardColor,
        padding: "20px",
        margin: "30px auto",
        width: "320px",
        borderRadius: "10px",
        textAlign: "center"
      }}>
        <h3>Add Contact</h3>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "10px", width: "90%", margin: "8px 0" }}
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ padding: "10px", width: "90%", margin: "8px 0" }}
        />

        <button
          onClick={addContact}
          style={{
            background: "#4a90e2",
            color: "white",
            padding: "10px",
            width: "100%",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Add Contact
        </button>
      </div>

      {/* CONTACT LIST */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        marginTop: "20px"
      }}>
        {contacts.map((c, index) => (
          <div key={index} style={{
            background: cardColor,
            padding: "15px",
            margin: "10px",
            borderRadius: "10px",
            width: "220px",
            textAlign: "center"
          }}>
            <h3>{c.name}</h3>
            <p>{c.phone}</p>

            <button
              onClick={() => deleteContact(index)}
              style={{
                background: "#ff4d4d",
                color: "white",
                border: "none",
                padding: "6px 12px",
                borderRadius: "5px"
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;