Three types of custom GitHub Actions
1. JavaScript Actions
- Built using JavaScript (Node.js).
- Execute custom logic using the Node.js runtime.
- Useful for API integrations, automation and complex logic.
2. Docker Actions
- Package the action's code and dependencies inside a Docker container.
- Can use different programming languages, provided the required runtime is available inside the container.
- Useful when you need a specific execution environment or system dependencies.
3. Composite Actions
- Built by combining multiple workflow steps into one reusable action.
- Can combine run steps (shell commands) and uses steps (existing actions).
- Useful for grouping repetitive tasks, such as AWS authentication, Terraform setup and deployment commands.

The Deployment workflow runs on pushes to master and includes the JavaScript Action.
javascript actions
