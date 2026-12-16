# Cursor deny rules

Add to the project's `.cursor/cli.json` (the Cursor agent CLI reads it; deny wins over allow):

```json
{
  "permissions": {
    "allow": [],
    "deny": [
      "Shell(gh pr merge)",
      "Shell(gh pr close)",
      "Shell(gh pr review)",
      "Shell(gh repo edit)",
      "Shell(gh repo delete)",
      "Shell(gh secret)",
      "Shell(gh workflow)",
      "Shell(gh ruleset)",
      "Shell(gh auth token)",
      "Shell(gh auth login)",
      "Shell(gh api -X DELETE)",
      "Shell(gh api -X PUT)",
      "Shell(gh api --method DELETE)",
      "Shell(gh api --method PUT)",
      "Shell(git push --mirror)",
      "Shell(git push --all)",
      "Shell(git push --delete)",
      "Shell(git push origin --delete)",
      "Shell(git push origin main)",
      "Shell(git push origin HEAD:main)",
      "Read(~/.ssh/**)",
      "Read(~/.config/gh/**)",
      "Read(~/.git-credentials)"
    ]
  }
}
```

- Cursor matches by prefix, so a force-push rule would also block `--force-with-lease`; the ruleset protects the default branch instead.
- A project `cli.json` permissions block can replace the global one; keep the full list here.
- Check the current Cursor documentation; the format has changed between versions.
