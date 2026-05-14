import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import HomePage from "./Pages/HomePage";
import CheckPolicy from "./Pages/CheckPolicy";
import Conflicts from "./Pages/ConflictsPolicy";
import PolicyDatabase from "./Pages/PolicyDatabase";
import ReadabilityAnalysis from "./Pages/ReadabilityAnalysis";
import ChatPage from "./Pages/ChatPage";
import "./App.css"

function App() {
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const location = useLocation();
  const [pageTitle, setPageTitle] = useState("dashboard");
  const [activeRole, setActiveRole] = useState("Approver");
  
  useEffect(() => {
    const path = location.pathname;
    if (path === "/") setPageTitle("Dashboard");
    else if (path === "/check_policy") setPageTitle("Check Policy");
    else if (path === "/conflicts") setPageTitle("Conflicts");
    else if (path === "/policy_db") setPageTitle("Policy Database");
    else if (path === "/readability") setPageTitle("Readability");
    else if (path === "/chat_assistant") setPageTitle("Chat Assistant");
    // else if (path === "/admin") setPageTitle("Admin");
  }, [location]);

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", backgroundColor: "#f8fafc" }}>
      <div style={{
        width: isSidebarVisible ? "280px" : "0px",
        transition: "width 0.3s ease",
        overflow: "hidden",
        flexShrink: 0
      }}>
        <Sidebar activeRole={activeRole}
        setActiveRole={setActiveRole}/>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "auto", backgroundColor: "#ffffff" }}>
        {/* Top Bar */}
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          padding: "10px 20px", 
          borderBottom: "1px solid #e2e8f0",
          backgroundColor: "#fff",
          gap: "15px"
        }}>
          <button 
            onClick={() => setIsSidebarVisible(!isSidebarVisible)}
            style={{ 
              background: "none", 
              border: "none", 
              cursor: "pointer", 
              display: "flex", 
              alignItems: "center",
              padding: "5px",
              borderRadius: "4px",
              transition: "background 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#f1f5f9"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-panel-left" aria-hidden="true">
              <rect width="18" height="18" x="3" y="3" rx="2"></rect>
              <path d="M9 3v18"></path>
            </svg>
          </button>
          <h2 style={{ margin: 0, fontSize: "1.25rem", fontWeight: "600" }}>{pageTitle}</h2>
        </div>

        {/* Main Content */}
        <div style={{ padding: "20px", flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage/>} />
            <Route path="/check_policy" element={<div>{<CheckPolicy/>}</div>} />
            <Route path="/conflicts" element={<Conflicts/>} />
            <Route path="/policy_db" element={<PolicyDatabase activeRole={activeRole}
            setActiveRole={setActiveRole}/>} />
            <Route path="/readability" element={<ReadabilityAnalysis/>} />
            <Route path="/chat_assistant" element={<ChatPage/>} />
            {/* <Route path="/admin" element={<div>Admin Contant Will be here</div>} />
           */}
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
