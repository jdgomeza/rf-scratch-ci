# rf-scratch-ci

A scratch repository for RestateFlow's coding-step demo (icr-010 Track B): a small library with a bug, its tests and
a CI workflow. An agent fixes the bug in a sandbox without credentials; RestateFlow pushes its commits to
`agent/<step>`, opens the pull request and feeds CI failures and review comments back to the agent.
