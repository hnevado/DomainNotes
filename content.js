(function () {
  const domain = window.location.hostname;

  // Si ya hay un post-it abierto, no hacemos nada
  if (document.getElementById("miPostItExtension")) return;

  function mostrarPostIt() {
    const postit = document.createElement("div");
    postit.id = "miPostItExtension";
    postit.innerHTML = `
      <div class="postit-header">
        <button id="cerrarPostIt">×</button>
      </div>
      <textarea placeholder="Escribe tus notas aquí..."></textarea>
    `;
    document.body.appendChild(postit);

    const textarea = postit.querySelector("textarea");

    chrome.storage.local.get([domain], (result) => {
      if (result[domain]) {
        textarea.value = result[domain];
      }
    });

    textarea.addEventListener("input", () => {
      chrome.storage.local.set({ [domain]: textarea.value });
    });

    document.getElementById("cerrarPostIt").addEventListener("click", () => {
      postit.remove();
    });
  }

  mostrarPostIt();
  
})();
