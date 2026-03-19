'use client';

import React, { useState } from 'react';

const ConfigYamlSection: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  // The full config.yaml content provided in the file
  const configContent = `---
name: Local
version: 1.0.0
schema: v1
description: Workspaces flow
models:
  - name: qwen3.5-chat
    provider: ollama
    model: qwen3.5:9b
    roles: [chat]
    defaultCompletionOptions:
      temperature: 0.8
      topP: 0.98
      topK: 40
    chatOptions:
      baseAgentMessage: >
        ""
      basePlanMessage: >
        ""
      baseSystemMessage: >
        ""

  - name: qwen3.5-code
    provider: ollama
    model: qwen3.5:9b
    roles: [chat, autocomplete, edit]
    defaultCompletionOptions:
      temperature: 0.2
      topP: 0.8
      topK: 40
    chatOptions:
      baseAgentMessage: >
        ""
      basePlanMessage: >
        ""
      baseSystemMessage: >
        ""

  - name: qwen3.5-agent
    provider: ollama
    model: qwen3.5:9b
    capabilities: [tool_use, image_input]
    roles: [chat, edit, apply]
    defaultCompletionOptions:
      temperature: 0.4
      topP: 0.9
      topK: 50
      reasoning: true
      contextLength: 256000
      maxTokens: 192000
    chatOptions:
      baseAgentMessage: >
        ""
      basePlanMessage: >
        ""
      baseSystemMessage: >
        ""

  - name: qwen3.5-strict
    provider: ollama
    model: qwen3.5:9b
    capabilities: [tool_use, image_input]
    roles: [chat, edit, apply]
    defaultCompletionOptions:
      temperature: 0.4
      topP: 0.1
      topK: 10
      reasoning: true
      contextLength: 256000
      maxTokens: 192000
    chatOptions:
      baseAgentMessage: >
        ""
      basePlanMessage: >
        ""
      baseSystemMessage: >
        ""

  # - name: code (omnicoder)
  #   provider: ollama
  #   model: omnicoder:latest
  #   roles: [chat, apply, edit, autocomplete]
  #   defaultCompletionOptions:
  #     temperature: 0.6



context:
  - provider: diff
  - provider: file
  - provider: code
  - provider: terminal
  - provider: git  # Track recent commits
  - provider: workspace  # Entire workspace context

mcpServers:
  - name: ddg
    command: docker
    type: stdio
    args: ["run", "-i", "--rm", "mcp/duckduckgo"]
  
  - name: hackernews
    command: docker
    type: stdio
    args: ["run", "-i", "--rm", "mcp/hackernews-mcp"]

  - name: youtube
    command: docker
    type: stdio
    args: ["run", "-i", "--rm", "mcp/youtube-transcript"]

  - name: browser
    command: npx
    type: stdio
    args: ["@playwright/mcp@latest"]

  - name: Al-Quran
    type: streamable-http
    url: "https://mcp.tarteel.ai/mcp"`;

  return (
    <section className="mt-12">
      {/* Toggle Header */}
      <div 
        className={`flex items-center justify-between cursor-pointer group p-4 rounded-lg transition-colors duration-300 ${
          isExpanded ? 'bg-blue-50 border-l-4 border-blue-600' : 'bg-slate-50 hover:bg-slate-100 border-l-4 border-transparent'
        }`}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          {/* Icon */}
          <svg 
            className={`w-6 h-6 text-blue-600 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>

          {/* Subheading Joke */}
          <h3 className="text-xl font-medium text-slate-800">
            The Article is Long? Just Copy-Paste This Config! 🚀
          </h3>
        </div>

        {/* Toggle Arrow */}
        <svg 
          className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {/* Code Content */}
      {isExpanded && (
        <div className="mt-4 animate-fade-in">
          <pre className="bg-slate-900 text-green-400 p-6 rounded-lg overflow-x-auto font-mono text-sm shadow-inner border border-slate-700">
            <code>{configContent}</code>
          </pre>
          
          {/* Copy Hint */}
          <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
            <span>Click anywhere inside the code block to select all.</span>
            <span className="bg-slate-800 px-2 py-1 rounded text-slate-300">Ctrl+A • Ctrl+C</span>
          </div>
        </div>
      )}
    </section>
  );
};

export default ConfigYamlSection;