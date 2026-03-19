import ConfigYamlSection from "./ConfigSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-6">
      <main className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">
        
        {/* Header Section */}
        <header className="bg-blue-600 text-white p-8 rounded-t-xl">
          <h1 className="text-3xl font-bold mb-4 border-b-2 border-blue-400 pb-4 inline-block">
            Local AI Agent Setup Guide
          </h1>
          <p className="text-blue-100 text-lg max-w-3xl">
            Welcome to your private AI workspace. This guide will take you from zero technical knowledge to running a powerful local AI agent with Qwen3.5, VS Code, and custom tools.
          </p>

          {/* Highlight Box */}
          <div className="mt-6 bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg text-blue-900">
            <strong className="block mb-1">What are we building?</strong>
            We are setting up a "Local Agent." This means your AI runs entirely on your computer. Your code is private, it's fast (no internet lag), and you own the data.
          </div>
        </header>

        {/* Content Body */}
        <div className="p-8 space-y-12">
            <ConfigYamlSection />

          {/* Section 1: Ollama & Qwen3.5 */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-600 mb-4 flex items-center gap-3 border-l-4 border-blue-600 pl-4">
              <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">1</span>
              The Engine: Ollama & Qwen3.5
            </h2>
            
            <p className="text-lg mb-4">
              <strong>Ollama</strong> is the software that runs AI models on your computer. Think of it as a local version of a cloud service, but free and private.
            </p>

            <h3 className="text-xl font-medium text-slate-700 mb-2">Step 1: Install Ollama</h3>
            <ol className="list-decimal list-inside space-y-2 ml-4">
              <li className="pl-2 border-l-2 border-slate-200">
                <strong>Download:</strong> Go to the official website (ollama.com) and download the installer for your computer (Mac, Windows, or Linux).
              </li>
              <li className="pl-2 border-l-2 border-slate-200">
                <strong>Install:</strong> Run the file you just downloaded. Follow the simple prompts.
              </li>
              <li className="pl-2 border-l-2 border-slate-200">
                <strong>Verify:</strong> Open your terminal (Command Prompt on Windows, Terminal on Mac/Linux) and type: <code className="bg-slate-100 px-1 py-0.5 rounded text-sm font-mono">ollama</code>. If you see a menu or help text, it's working!
              </li>
            </ol>

            <h3 className="text-xl font-medium text-slate-700 mb-2 mt-6">Step 2: Get Qwen3.5</h3>
            <p className="text-lg mb-4">
              <strong>Why Qwen3.5?</strong> This is a top-tier model known for being incredibly smart at coding, understanding complex instructions, and reasoning logically. It is currently one of the best models you can run locally.
            </p>

            <p className="mb-2">To download it, type this command into your terminal:</p>
            
            <pre className="bg-slate-900 text-green-400 p-4 rounded-lg overflow-x-auto font-mono text-sm my-4 border border-slate-700">ollama pull qwen3.5</pre>

            <p className="text-slate-500 italic mb-6">
              Note: This will take a few minutes depending on your internet speed. You will see progress bars in your terminal.
            </p>

            {/* Success Box */}
            <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg text-green-900">
              <strong className="block mb-1">Test it out!</strong>
              Type <code className="bg-green-100 px-1 py-0.5 rounded text-sm font-mono">ollama run qwen3.5</code> and ask it: "Write a Python script that calculates the Fibonacci sequence."
            </div>
          </section>

          {/* Section 2: VS Code & Continue */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-600 mb-4 flex items-center gap-3 border-l-4 border-blue-600 pl-4">
              <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">2</span>
              The Editor: VS Code + Continue
            </h2>

            <p className="text-lg mb-4">
              <strong>VS Code</strong> is the world's most popular code editor. <strong>Continue</strong> is a plugin that gives VS Code an AI brain using your local Ollama.
            </p>

            <h3 className="text-xl font-medium text-slate-700 mb-2">Step 1: Install VS Code</h3>
            <ol className="list-decimal list-inside space-y-2 ml-4">
              <li className="pl-2 border-l-2 border-slate-200">Download Visual Studio Code from <a href="https://code.visualstudio.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">code.visualstudio.com</a>.</li>
              <li className="pl-2 border-l-2 border-slate-200">Install and launch it.</li>
            </ol>

            <h3 className="text-xl font-medium text-slate-700 mb-2 mt-6">Step 2: Install the Continue Extension</h3>
            <ol className="list-decimal list-inside space-y-2 ml-4">
              <li className="pl-2 border-l-2 border-slate-200">In VS Code, look at the left sidebar. Click the square icon (Extensions).</li>
              <li className="pl-2 border-l-2 border-slate-200">Type "Continue" in the search bar.</li>
              <li className="pl-2 border-l-2 border-slate-200">Click "Install" on the extension by <strong>Continue.dev</strong>.</li>
            </ol>

            <h3 className="text-xl font-medium text-slate-700 mb-2 mt-6">Step 3: Connect to Ollama</h3>
            <p className="text-lg mb-4">By default, Continue might try to connect to the cloud. We want it to use your local computer.</p>
            
            <pre className="bg-slate-900 text-green-400 p-4 rounded-lg overflow-x-auto font-mono text-sm my-4 border border-slate-700">
              1. Press Ctrl+Shift+P (or Cmd+Shift+P on Mac) to open commands.<br />
              2. Type: "Continue: Select LLM Provider"<br />
              3. Choose: "Ollama"<br />
              4. It will automatically find your running Ollama instance!
            </pre>

            <p className="text-lg font-medium text-green-700 mt-4 bg-green-50 p-3 rounded border border-green-200">
              You are now ready to chat with your AI inside VS Code!
            </p>
          </section>

          {/* Section 3: MCP & Docker */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-600 mb-4 flex items-center gap-3 border-l-4 border-blue-600 pl-4">
              <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">3</span>
              Superpowers: MCP Servers
            </h2>

            {/* Warning Box */}
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg text-yellow-900 mb-6">
              <strong className="block mb-1">Important Concept:</strong>
              By default, your AI only knows about text and code. To make it do things (like search the web, read files, or check emails), we need <strong>MCP Servers</strong>.
            </div>

            <h3 className="text-xl font-medium text-slate-700 mb-2">What is MCP?</h3>
            <p className="mb-4">
              <strong>MCP (Model Context Protocol)</strong> is a standard way to give your AI "hands." An MCP server is a small program that connects your AI to the outside world.
            </p>

            <h3 className="text-xl font-medium text-slate-700 mb-2">Why use Docker for MCP?</h3>
            <p className="mb-4">We recommend using <strong>Docker Desktop</strong>. Think of it as a "magic box" that keeps the server safe and isolated so it can't accidentally break your main computer.</p>

            <h3 className="text-xl font-medium text-slate-700 mb-2">The Golden Rule:</h3>
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg text-blue-900 mb-6">
              <strong>Never add a server to your config until you have successfully run it in Docker Desktop first!</strong><br />
              This ensures all dependencies are installed and the server is healthy.
            </div>

            <h3 className="text-xl font-medium text-slate-700 mb-2">Step-by-Step Example: Adding YouTube Transcript Server</h3>
            <p className="mb-4">Let's add a tool that lets your AI read YouTube transcripts.</p>

            <ol className="list-decimal list-inside space-y-2 ml-4">
              <li className="pl-2 border-l-2 border-slate-200">
                <strong>Open Docker Desktop:</strong> Ensure Docker Desktop is running on your computer.
              </li>
              
              <li className="pl-2 border-l-2 border-slate-200">
                <strong>Run the Container:</strong> Open your terminal and run this command to start the server immediately:
              </li>
              
              <pre className="bg-slate-900 text-green-400 p-3 rounded-lg overflow-x-auto font-mono text-sm my-2 border border-slate-700">docker run -i --rm mcp/youtube-transcript</pre>

              <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded-r-lg text-green-900 mb-2">
                <strong>Check for success:</strong><br />
                If you see logs scrolling in your terminal, the server is running and ready!
              </div>

              <li className="pl-2 border-l-2 border-slate-200">
                <strong>Add to Config:</strong> Now that the terminal says "running," we can tell Continue to use it.
                
                <p className="mt-3 text-sm text-slate-600">Open your VS Code settings (or create a file named <code className="bg-slate-100 px-1 py-0.5 rounded text-xs font-mono">.continue/config.yaml</code> in your project folder) and add this block:</p>

                <pre className="bg-slate-900 text-green-400 p-3 rounded-lg overflow-x-auto font-mono text-sm my-2 border border-slate-700">
                  servers:<br />
  - name: youtube<br />
    command: docker<br />
    type: stdio<br />
    args: ["run", "-i", "--rm", "mcp/youtube-transcript"]
                </pre>

                <p className="text-sm text-slate-500 italic">
                  Note: The <code className="bg-slate-100 px-1 py-0.5 rounded text-xs font-mono">args</code> tell Continue to run the specific Docker command we used in step 2.
                </p>
              </li>
            </ol>

            <h3 className="text-xl font-medium text-slate-700 mb-2 mt-6">Where to find more servers?</h3>
            <p className="mb-4">Visit the <a href="https://github.com/modelcontextprotocol/servers" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">MCP Servers GitHub Repository</a>. This is the central hub for all available tools. Look for "Docker" in the description to see which ones are easy to run.</p>
          </section>

        </div>

        {/* Footer */}
        <footer className="bg-slate-50 border-t border-slate-200 p-6 text-center text-slate-500 text-sm">
          <p>You now have a private, powerful AI agent running locally on your machine!</p>
        </footer>

      </main>
    </div>
  );
}