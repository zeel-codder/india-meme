# india-meme

A Claude Code mod that gives the terminal a desi meme flavour.
It changes only what you see on screen. It never changes what the model reads.

## What it changes

| Where | Default | With india-meme |
| --- | --- | --- |
| Spinner while thinking | `Sauteing…` | `Dimag laga raha hoon…`, `Ruko zara, sabar karo…` |
| Spinner while running tools | `Sauteing…` | `Jugaad kar raha hoon…`, `Bhai dhoondh raha hai…` |
| Spinner while writing the reply | `Sauteing…` | `Likh raha hoon bhai…` |
| Line at the end of a turn | `Baked for 3s` | `Ho gaya bhai for 3s` |
| Spinner tips | `Tip: …` | `Bhai ki salah: …` |
| Empty prompt | default placeholder | `Bol bhai, kya karna hai?` |

The phrase stays the same for a whole turn, so it does not flicker.
It changes from one turn to the next.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install india-meme --marketplace zeel-codder/india-meme
```

Answer `y` to add the marketplace, then pick a scope.

This repository is private. You need read access to it, and GitHub must be set up on your computer (`gh auth login` or an SSH key).

## Try it without installing

```
git clone git@github.com:zeel-codder/india-meme.git
claude --plugin-dir ./india-meme
```

## Add your own phrases

Edit the lists at the top of `hooks/register.ts`:

- `THINKING`: spinner while Claude thinks
- `WORKING`: spinner while tools run
- `RESPONDING`: spinner while Claude writes the reply
- `DONE`: the word in the line at the end of a turn
- `TIPS`: spinner tips
- `PLACEHOLDERS`: text in the empty prompt

## Limits

- Tool rows such as `Read 3 files` or `Bash(...)` keep their own names. The mod API cannot rename them.
- The spinner tips and end-of-turn line show in the terminal only.

## Files

- `.claude-plugin/plugin.json`: the mod's manifest
- `.claude-plugin/marketplace.json`: makes this repository installable with `/plugin install`
- `hooks/hooks.json`: names the hooks module
- `hooks/register.ts`: the code
