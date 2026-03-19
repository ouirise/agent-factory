# Skill: Terminal Echo Execution

## Core Mechanism
Execute commands via: `echo "prompt" | ollama run <model>`

## Rules
1. **Format**: Always wrap prompts in quotes inside `echo`.
2. **Pipe**: Use `|` to send output directly to the running model instance.
3. **Stream**: Expect real-time character-by-character response in terminal.
4. **Completion**: Response ends when model finishes generating.

## Examples
- Simple: `echo "What is 2+2?" | ollama run qwen3:0.6b`
- Multi-line: `cat << EOF | ollama run qwen3:0.6b\nPrompt text\nEOF`

## Constraints
- No interactive input (no `read`, no waiting for user).
- Do not generate destructive shell commands (`rm`, etc.).
- Model must respond to the piped stream immediately.