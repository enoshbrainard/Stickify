import { useEffect, useState } from "react";

function App() {
  const [note, setNote] = useState("");
  const [host, setHost] = useState("");

  // Load current site's hostname + existing note when popup opens
  useEffect(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const h = new URL(tabs[0].url).hostname;
      setHost(h);
      chrome.storage.sync.get([h], (res) => {
        if (res[h]) setNote(res[h]);
      });
    });
  }, []);

  const saveNote = () => {
    if (!host) return;
    chrome.storage.sync.set({ [host]: note }, () => {
      console.log("Saved:", host, note);
      alert("Note saved for " + host);
    });
  };

  return (
    <div className="p-4 w-80">
      <h1 className="text-xl font-bold mb-2">Contextual Notes</h1>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write a note for this site..."
        className="border p-2 w-full h-28"
      />
      <button
        onClick={saveNote}
        className="bg-blue-500 text-white p-2 mt-2 rounded w-full"
      >
        Save Note
      </button>
    </div>
  );
}

export default App;
