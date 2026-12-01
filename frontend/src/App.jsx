
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatPanel from "./components/ChatPanel";
import CodeWorkspace from "./components/CodeWorkspace";
import api from "./services/api";

function App() {
    const [backendStatus, setBackendStatus] = useState("Checking...");

    useEffect(() => {
        api.get("/health")
            .then((response) => {
                if (response.data.status === "UP") {
                    setBackendStatus("Connected");
                } else {
                    setBackendStatus("Unavailable");
                }
            })
            .catch(() => {
                setBackendStatus("Disconnected");
            });
    }, []);

    return (
        <div className="h-screen w-full flex overflow-hidden bg-[#0f172a]">
            <Sidebar />
            <ChatPanel backendStatus={backendStatus} />
            <CodeWorkspace />
        </div>
    );
}

export default App;
