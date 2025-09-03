console.log("Content script injected!"); // debug log

(function () {
  const url = window.location.hostname;

  // Function to show alert once
  function showNoteOnce(note) {
    const key = `note-shown-${url}`;
    if (!sessionStorage.getItem(key)) {
      alert("Saved note for this site:\n\n" + note);
      sessionStorage.setItem(key, "true");
    }
  }

  // 1. Show on page load
  chrome.storage.sync.get([url], (result) => {
    if (result[url]) {
      showNoteOnce(result[url]);
    }
  });

  // 2. Show when tab becomes active (only once per session)
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      chrome.storage.sync.get([url], (result) => {
        if (result[url]) {
          showNoteOnce(result[url]);
        }
      });
    }
  });
})();
