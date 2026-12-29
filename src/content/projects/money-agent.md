---
title: Money Agent for the Terminal
problem: Logging every purchase in a form is slow. Telling an AI chat is quicker, but it can invent an amount or get a sum wrong.
solution: A terminal agent where I type "lunch 15, petrol 60 yesterday" and it logs both. The AI model only reads what I say and picks the action. Plain code checks it, does every sum and keeps the data on my computer.
tools: [Python, SQLite, Claude, OpenAI API, Gemini, Ollama, Apple Vision]
status: in-progress
priority: 2
period: Dec 2026 – Ongoing
start: '2026-12'
---

## Problem

Tracking money only works if logging takes seconds. Typing a sentence is quick, but language models are weak at the part that matters most: they can misread a figure, add wrongly, or say something is saved when it is not. I wanted the ease of a chat with numbers I can trust, and the choice to keep everything on my own computer.

## How it works

<style>
.prose figure svg.flow-tall { display: none; }
@media (max-width: 599px) {
  .prose figure svg.flow-wide { display: none; }
  .prose figure svg.flow-tall { display: block; }
}
</style>

<figure>
<svg class="flow-wide" viewBox="0 0 720 326" role="img" aria-label="A typed message, a receipt photo or a bank statement goes to an AI model, cloud or local, which picks the actions. Code checks the amounts, dates and categories. Clear changes are saved in a SQLite database on my computer, and anything unsure waits for my yes first. Code does every sum from the database and gives the answer." font-size="13" style="font-family: inherit"><defs><marker id="ma-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--g2)"/></marker></defs><g fill="none" stroke="var(--g2)" stroke-width="1.5"><path d="M152,55 C176,55 172,101 194,101" marker-end="url(#ma-arrow)"/><path d="M152,101 H194" marker-end="url(#ma-arrow)"/><path d="M152,147 C176,147 172,101 194,101" marker-end="url(#ma-arrow)"/><path d="M326,101 H372" marker-end="url(#ma-arrow)"/><path d="M514,101 H560" marker-end="url(#ma-arrow)"/><path d="M444,128 V184" marker-end="url(#ma-arrow)"/><path d="M514,213 C546,213 528,118 560,118" marker-end="url(#ma-arrow)"/><path d="M632,128 V184" marker-end="url(#ma-arrow)"/><path d="M632,240 V278" marker-end="url(#ma-arrow)"/></g><text x="18" y="26" fill="var(--muted)" font-size="11" letter-spacing="1">INPUT</text><rect x="18" y="38" width="134" height="34" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="85" y="59.5" text-anchor="middle" fill="var(--muted)">message</text><rect x="18" y="84" width="134" height="34" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="85" y="105.5" text-anchor="middle" fill="var(--muted)">receipt photo</text><rect x="18" y="130" width="134" height="34" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="85" y="151.5" text-anchor="middle" fill="var(--muted)">bank statement</text><rect x="196" y="74" width="130" height="54" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="261" y="97" text-anchor="middle" fill="var(--text)">AI model</text><text x="261" y="114" text-anchor="middle" fill="var(--muted)" font-size="11">cloud or local</text><rect x="374" y="74" width="140" height="54" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="444" y="97" text-anchor="middle" fill="var(--text)">checks in code</text><text x="444" y="114" text-anchor="middle" fill="var(--muted)" font-size="11">amounts, dates</text><rect x="562" y="74" width="140" height="54" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="632" y="97" text-anchor="middle" fill="var(--text)">SQLite</text><text x="632" y="114" text-anchor="middle" fill="var(--muted)" font-size="11">on my computer</text><rect x="374" y="186" width="140" height="54" rx="8" fill="var(--bg)" stroke="var(--g3)"/><text x="444" y="209" text-anchor="middle" fill="var(--text)">waits for my yes</text><text x="444" y="226" text-anchor="middle" fill="var(--muted)" font-size="11">save or discard</text><rect x="562" y="186" width="140" height="54" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="632" y="209" text-anchor="middle" fill="var(--text)">sums in code</text><text x="632" y="226" text-anchor="middle" fill="var(--muted)" font-size="11">habits, plan, limits</text><rect x="562" y="280" width="140" height="34" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="632" y="301.5" text-anchor="middle" fill="var(--text)">answer</text><text x="454" y="160" fill="var(--g3)" font-size="11">if unsure</text></svg>
<svg class="flow-tall" viewBox="0 0 340 494" role="img" aria-label="A typed message, a receipt photo or a bank statement goes to an AI model, cloud or local, which picks the actions. Code checks the amounts, dates and categories. Clear changes are saved in a SQLite database on my computer, and anything unsure waits for my yes first. Code does every sum from the database and gives the answer." font-size="13" style="font-family: inherit"><defs><marker id="ma-arrow-tall" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--g2)"/></marker></defs><g fill="none" stroke="var(--g2)" stroke-width="1.5"><path d="M62,62 C62,74 170,64 170,80 V90" marker-end="url(#ma-arrow-tall)"/><path d="M170,62 V90" marker-end="url(#ma-arrow-tall)"/><path d="M278,62 C278,74 170,64 170,80 V90" marker-end="url(#ma-arrow-tall)"/><path d="M170,142 V168" marker-end="url(#ma-arrow-tall)"/><path d="M130,220 C130,234 97,232 97,246 V326" marker-end="url(#ma-arrow-tall)"/><path d="M222,220 C222,234 245,232 245,246 V256" marker-end="url(#ma-arrow-tall)"/><path d="M245,308 C245,322 150,312 150,326" marker-end="url(#ma-arrow-tall)"/><path d="M97,380 V406" marker-end="url(#ma-arrow-tall)"/><path d="M182,433 H220" marker-end="url(#ma-arrow-tall)"/></g><text x="12" y="18" fill="var(--muted)" font-size="11" letter-spacing="1">INPUT</text><rect x="10" y="28" width="104" height="34" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="62" y="49.5" text-anchor="middle" fill="var(--muted)">message</text><rect x="118" y="28" width="104" height="34" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="170" y="49.5" text-anchor="middle" fill="var(--muted)">receipt photo</text><rect x="226" y="28" width="104" height="34" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="278" y="49.5" text-anchor="middle" fill="var(--muted)">bank CSV</text><rect x="85" y="92" width="170" height="50" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="170" y="113" text-anchor="middle" fill="var(--text)">AI model</text><text x="170" y="130" text-anchor="middle" fill="var(--muted)" font-size="11">cloud or local</text><rect x="85" y="170" width="170" height="50" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="170" y="191" text-anchor="middle" fill="var(--text)">checks in code</text><text x="170" y="208" text-anchor="middle" fill="var(--muted)" font-size="11">amounts, dates</text><rect x="170" y="258" width="150" height="50" rx="8" fill="var(--bg)" stroke="var(--g3)"/><text x="245" y="279" text-anchor="middle" fill="var(--text)">waits for my yes</text><text x="245" y="296" text-anchor="middle" fill="var(--muted)" font-size="11">save or discard</text><rect x="12" y="328" width="170" height="52" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="97" y="350" text-anchor="middle" fill="var(--text)">SQLite</text><text x="97" y="367" text-anchor="middle" fill="var(--muted)" font-size="11">on my computer</text><rect x="12" y="408" width="170" height="50" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="97" y="429" text-anchor="middle" fill="var(--text)">sums in code</text><text x="97" y="446" text-anchor="middle" fill="var(--muted)" font-size="11">habits, plan, limits</text><rect x="222" y="416" width="106" height="34" rx="8" fill="var(--bg)" stroke="var(--border)"/><text x="275" y="437.5" text-anchor="middle" fill="var(--text)">answer</text><text x="256" y="243" fill="var(--g3)" font-size="11">if unsure</text></svg>
<figcaption>The model picks the action. Code checks it, saves it and does the sums, so changing models never changes my numbers.</figcaption>
</figure>

<figure>
<img src="/projects/money-agent/report.png" alt="A report page for one month: the cost to survive and to live comfortably, a list of spending habits such as weekend spending and monthly bills, and a bar chart of spending by category." width="1720" height="2230" loading="lazy">
<figcaption>The page it drafts when I ask for one. All figures shown are made up.</figcaption>
</figure>

## Approach

- **The model never does the maths.** It returns a small JSON action, such as "log these two items". Code works out dates, totals, trends and limits.
- **An amount I did not write is never saved by itself.** If a figure isn't in my message, or a date is in the future, it waits for my yes. Photos and bank statements always wait. The last 100 changes can be undone.
- **Any model works.** It runs with Claude, OpenAI, Gemini or OpenRouter, or with a local model through Ollama, LM Studio or llama.cpp. With a local model, nothing leaves my own devices.
- **It analyses habits.** It looks at the last 90 days for trends, weekend spending, repeat purchases, monthly bills and what runs over plan. It can also check whether I can afford something.
- **It prepares a Malaysian tax return.** It reads an EA form, asks about each relief, applies the limits and drafts the Form BE figures for 2025 or 2026. I copy them into MyTax myself. It files nothing.
- **One Python file, no packages to install.** Storage is a local SQLite database, and PDFs and photos of the tax form are read on the Mac with Apple's own tools.

## Testing

87 automated tests run against a fake model that gives scripted answers, including wrong ones. A separate full test uses a real model with made-up statements, receipts, tax forms and conversations. A built-in `check` command tries any new model on 24 situations before I rely on it.

## Outcome

Version 0.4.0 works on a Mac and covers logging, imports, habit analysis, planning and the tax draft. The tax figures are estimates, and MyTax shows the final ones. Next are better categories for photos and a question when a receipt is in a foreign currency.
