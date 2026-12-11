# How I use AI to quote faster

🇬🇧 English · [🇦🇷 Español](ai-workflow.es.md)

This page describes **a working method**, not code. The chat workflow below does not live in this repository. What the repository contains is the output of that method: the app that turns a decided quote into a clean document.

## Who decides what

| The AI helps with | I decide |
| --- | --- |
| Code design and structure of this app | What a quote must contain, and how to make quoting faster |
| Comparing a budget with the market | The final price, using my experience and my knowledge of the client |
| Spotting gaps in scope and limits | What is in and out of scope, and the revision limits |
| Building the document quickly | Whether the document is correct before it goes to the client |

AI proposes and builds; I judge and sign off. A number never reaches a client unless I have reviewed it.

## The workflow

1. **Brief.** I tell the AI the work and my starting budget.
2. **Market check.** We compare the budget with typical market ranges and I ask how competitive it is. The AI's figures are a reference, not a truth; I check them against what I know.
3. **Price for this client.** Given the client, the type of job and the relationship, we think through the best price to offer (for example, a lower entry price, or splitting into phases).
4. **Scope and limits.** We define precisely what is included, what is not, how many revision rounds there are and what is charged separately. This is the part that prevents disputes later.
5. **Decision.** With my own experience and judgment I settle the numbers and the wording.
6. **Document.** The AI builds the quote, and I generate the PDF with this app. When the client accepts I switch the same document to a payment request, and later to a receipt (marked *paid* or *partially paid*).

What used to take a long time now takes a short conversation, and the result is more consistent.

## What is public and what is not

- **Public:** the method (this page), the app, and a generic prompt template (below).
- **Not public:** real clients, real prices charged, real market figures and any conversation with a client. Those stay private on purpose.

## Prompt template

This is a **template** to adapt, not a record of a real conversation. Replace the placeholders in `[brackets]`.

```text
I need to quote a project.

Context
- Service: [type of work]
- Client: [type of client, size, how we know each other]
- My starting budget: [amount and currency]
- Deadline: [date or duration]

Help me with
1. Is this budget competitive for [market/country]? Give a range and say how sure you are.
2. Given the client and the job, what price would you suggest and why? Offer 2 options.
3. Define scope: what is included, what is NOT, revision rounds, and what is charged separately.
4. List risks or gaps in the brief that I should clarify before sending.

Rules
- Do not invent market data: if you are not sure, say so.
- I make the final decision on price and scope.
```

## Limits worth stating

- The AI can be wrong about market prices. I treat its answers as input to my judgment.
- The method depends on my experience; it speeds up the work, it does not replace knowing the business.
- This app does not call any AI. The AI is used while building the app and while preparing a quote, outside of it.
