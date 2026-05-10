let editor;

require.config({
  paths: {
    vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs"
  }
});

require(["vs/editor/editor.main"], function () {

  editor = monaco.editor.create(document.getElementById("editor"), {

    value: `public class Main {

    public static void main(String[] args) {

        System.out.println("Hello World");

    }

}`,

    language: "java",
    theme: "vs-dark",
    automaticLayout: true,
    fontSize: 16

  });

});

document.getElementById("runBtn").addEventListener("click", async () => {

  const code = editor.getValue();

  document.getElementById("output").innerText = "Running...";

  const response = await fetch("/run", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      code
    })

  });

  const data = await response.json();

  document.getElementById("output").innerText = data.output;

});