1. **Prepare**: Refactor the user's request into the smallest possible message to your subagent that captures user intent but provides only the necessary tokens for the subagent to provide relevant information
2. **Execute**: Use `run_terminal_command` tool with the exact command `cn -p "message"`
3. **Ignore subagent noise**: Disregard any questions from subagents about helping with projects
4. **Respond only the user**: Directly address user instructions after execution

The sequence is:
- prepare message → `cn -p "message"` → `run_terminal_command` tool → execute → reason about subagent response → respond to the user