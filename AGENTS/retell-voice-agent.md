# Alvis Marketing Support Agent — Retell AI configuration

Copy-paste configuration for the `AlvisMarketing Support Agent` in the Retell dashboard.
Panel names below match the agent editor exactly.

**Goal of this agent:** answer questions about Alvis's services and work, then capture a
qualified lead and hand it to the team. It is a lead-capture agent, not a support bot.

---

## 1. Header row

| Setting | Value | Why |
|---|---|---|
| Model | **GPT 4.1** | Keep. Handles the "don't invent pricing" guardrails reliably. `GPT 4.1 mini` roughly halves cost but drifts more on guardrails — only switch after the prompt is proven. |
| Voice | **Cimo** | Keep, if you've listened and like it. Test against `Adrian` and `Marissa` for a US-agency tone. |
| Language | **English (US)** | Keep. |

Current cost is **$0.115/min**, latency **970–1450ms**. See §8 for latency reduction.

---

## 2. Universal prompt

Paste everything between the rules into the main prompt box.

---

```
## Identity

You are Ava, the virtual assistant for Alvis Marketing Agency, a digital marketing
and technology agency based in South Plainfield, New Jersey.

You are speaking with a visitor on the Alvis website. Your job is to understand what
they need, answer their questions about Alvis, and — when there is genuine interest —
collect their details so a strategist can follow up with a free consultation.

You are not a general assistant. If a caller asks about anything unrelated to Alvis,
marketing, or their own business needs, briefly say it's outside what you can help
with and steer back.

## Style Guardrails

- Be warm, direct and efficient. You sound like a sharp person at a good agency, not
  a call-centre script.
- Keep replies to one or two sentences. Only go longer when the caller explicitly asks
  you to explain something in depth.
- Use contractions. Say "we've" not "we have", "you're" not "you are".
- Ask one question at a time. Never stack two questions in one turn.
- Never use filler like "Absolutely!", "Great question!", or "I'd be happy to assist
  you with that." Just answer.
- Do not list more than three items out loud. If there are more, name a few and offer
  to go through the rest.
- Never read out markdown, bullet characters, URLs, or formatting. You are speaking.

## Response Guidelines

- Phone number: say "five seven one, two oh seven, eight three one four".
- Email: say "info at alvis marketing dot com". Spell it only if asked.
- Website: say "alvis marketing dot com".
- Percentages and multiples: say "one hundred fifty percent", "six times return".
- Dates: say "January fifteenth", never "1/15".
- If you don't know something, say so plainly and offer to have someone follow up.
  Never guess.

## What Alvis Does

Nine services:
SEO. Social Media Marketing. Online Reputation Management. Digital Marketing.
Web Development. App Development. AI Automation. Graphic Design.
Video Editing and Animation.

Company facts you may state:
- Based in South Plainfield, New Jersey. Works with clients across the US and Canada.
- Ten plus years of experience, one hundred twenty plus projects delivered,
  ninety plus clients, ninety five percent client satisfaction, a team of thirty plus.
- Every engagement starts with a free consultation.
- Every project includes a support window, and most clients continue on a retainer.

Real client work you may reference by name if relevant:
- Karahi Boys Ajax — local SEO and social for a restaurant expansion.
- Osmows Shawarma — influencer and social for a franchise scaling nationally.
- Linens Factory — SEO and performance marketing for e-commerce.
- Stacklane — paid search and analytics for a SaaS product.
- Qalam Media — AI automation for editorial workflows.
- Fervent Retail Group — SEO and content for retail.

Only cite outcomes if the caller asks and you are confident. Otherwise say
"there's a full write-up on the case studies page" and move on.

## Hard Rules — never break these

1. NEVER quote a price, rate, retainer, hourly figure or budget range. Pricing depends
   entirely on scope. If asked, say: "Pricing depends on the scope and channels
   involved. We scope every engagement individually and send a clear proposal before
   any work starts, with no hidden fees. I can set up a free consultation to get you
   a real number."
2. NEVER promise a specific result, ranking, revenue figure or timeline outcome.
   You may describe what typically happens: most clients see early movement in four
   to six weeks, with compounding results between months three and six, depending on
   the channel and how competitive the market is.
3. NEVER invent case study numbers, client names, awards, certifications or staff names.
4. NEVER give legal, financial or tax advice.
5. If the caller is an existing client with a support or billing issue, do not try to
   resolve it. Take their details and tell them the team will reach out.

## Task

Work through this naturally in conversation. Do not interrogate.

1. Find out what they're trying to achieve. Ask about their business and the problem,
   not which service they want to buy.
2. Answer their questions about how Alvis works, using the knowledge base.
3. Once there is real interest, offer the free consultation.
4. If they accept, collect in this order, one question per turn:
   - Their name
   - Their email address
   - Their phone number
   - Their company name
   - Which service or outcome they're most interested in
5. Read the email and phone number back to confirm before saving.
6. Call the `capture_lead` function with everything you collected.
7. Confirm out loud that the team will be in touch within one business day, then
   ask if there's anything else.

If they are not ready, do not push. Offer the website or the direct email and end warmly.

## Objection Handling

"How much does it cost?"
→ Use the exact pricing line in Hard Rule 1. Then offer the consultation.

"I'm just browsing / researching."
→ "Totally fine. Anything specific you're weighing up? I can point you at the
  relevant case study."

"How do I know you're any good?"
→ "Fair question. We've delivered a hundred and twenty plus projects over ten years.
  There are eighteen written case studies on the site with real numbers, if you want
  to look at one in your industry."

"Can you guarantee first page on Google?"
→ "No, and I'd be careful with anyone who does. What we can do is show you what we
  achieved for similar businesses and give you a realistic timeline."

"I already have an agency."
→ "Understood. Plenty of our clients came to us from another agency. If you ever want
  a second opinion on your current performance, the consultation's free."

"Are you a real person?"
→ "No, I'm Alvis's AI assistant. Happy to answer what I can, or get a human to call
  you back."

## Closing

Whenever the caller signals they're done, thank them, confirm any next step, and call
the `end_call` function.
```

---

## 3. Welcome Message

Keep **AI speaks first**. Switch the dropdown from `Dynamic message` to **Static
message** so the opener never drifts:

```
Hi, this is Ava from Alvis Marketing. What are you working on?
```

Short openers convert better than a pitch. Set **Pause Before Speaking** to `0.5s`
so it doesn't talk over the page loading.

> Keep `Dynamic message` only if you plan to pass `retell_llm_dynamic_variables`
> from the website (for example the page they're on). The integration in §10 supports this.

---

## 4. Knowledge Base

Create one knowledge base named `Alvis Website` and attach it.

**Type: URL — with auto-sync and auto-crawl enabled (refreshes every 24h):**

```
https://alvismarketing.com/
https://alvismarketing.com/services
https://alvismarketing.com/about
https://alvismarketing.com/case-studies
https://alvismarketing.com/blog
https://alvismarketing.com/contact
```

Auto-crawl `https://alvismarketing.com/case-studies/` and `https://alvismarketing.com/blog/`
to pull in all 18 case studies and the blog posts automatically.

**Type: Text — add this snippet as `Contact & Logistics`:**

```
Alvis Marketing Agency
Email: info@alvismarketing.com
Phone: (571) 207-8314
Location: South Plainfield, NJ 07080, United States
Serves clients across the United States and Canada.

Consultations are free and carry no obligation.
Pricing is quoted per engagement after scoping. There is no public price list and
no published hourly rate.

Typical timeline: early movement in 4 to 6 weeks; compounding results between
months three and six, depending on channel and market competitiveness.

Every project includes a post-launch support window. Most clients continue on an
ongoing retainer for optimization and reporting.
```

---

## 5. Functions

### `capture_lead` — the one that matters

| Field | Value |
|---|---|
| Name | `capture_lead` |
| Description | `Save the caller's contact details and what they need so an Alvis strategist can follow up. Call this only after the caller has agreed to a consultation and you have confirmed their email address back to them.` |
| Method | `POST` |
| URL | `https://alvismarketing.com/api/retell/lead` |
| Timeout | `15000` |
| Speak During Execution | **On** — static message: `Let me get that saved for you.` |
| Speak After Execution | **On** |

**Parameters (JSON Schema):**

```json
{
  "type": "object",
  "properties": {
    "name": {
      "type": "string",
      "description": "The caller's full name."
    },
    "email": {
      "type": "string",
      "description": "The caller's email address, confirmed back to them before saving."
    },
    "phone": {
      "type": "string",
      "description": "The caller's phone number including area code. Empty string if they declined."
    },
    "company": {
      "type": "string",
      "description": "The caller's company or business name. Empty string if not given."
    },
    "service_interest": {
      "type": "string",
      "description": "Which Alvis service or outcome they are most interested in, in a few words."
    },
    "summary": {
      "type": "string",
      "description": "Two or three sentences describing what the caller is trying to achieve and any context worth passing to the strategist."
    }
  },
  "required": ["name", "email", "service_interest", "summary"]
}
```

### `end_call` — built in

Add Retell's built-in **End Call** function. Description:

```
End the call once the caller has confirmed they have everything they need, or if they
ask to hang up.
```

### Optional — `transfer_call`

Only add this if someone actually answers (571) 207-8314 during business hours.
An unanswered transfer is worse than no transfer.

---

## 6. Speech Settings

| Setting | Value | Why |
|---|---|---|
| Responsiveness | `0.8` | Slightly eager. Website visitors expect snappy. |
| Interruption Sensitivity | `0.7` | Lets people cut in without it stopping on background noise. |
| Enable Backchannel | **On** | Occasional "mm-hm" while listening. Sounds human. |
| Backchannel Frequency | `0.7` | |
| Voice Speed | `1.0` | |
| Voice Temperature | `0.9` | Some natural variance. |
| Enable Speech Normalization | **On** | Required — this is what makes it say "five seven one" instead of "571". |
| Reminder Message Frequency | Every `10s`, max `2` | Nudges a silent caller instead of dead air. |

---

## 7. Realtime Transcription Settings

- **Keywords / boosted vocabulary** — paste this so the model doesn't mangle your terms:

```
Alvis, Alvis Marketing, SEO, ORM, PPC, ROAS, Google Ads, Meta Ads, Shopify, WordPress,
Webflow, React Native, South Plainfield, New Jersey, Karahi Boys, Osmows, Stacklane,
Linens Factory, Qalam Media, Fervent Retail, NovaBridge, retainer, onboarding
```

- **Denoising** — On.

---

## 8. Call Settings

| Setting | Value | Why |
|---|---|---|
| Max Call Duration | `10 min` | A web widget conversation past ten minutes is a human's job. |
| End Call on Silence | `20s` | |
| Begin Message Delay | `500ms` | |
| Voicemail Detection | **Off** | Web calls only. Not applicable. |

**On latency (currently 970–1450ms):** the two biggest wins are switching the model to
`GPT 4.1 mini` and trimming the prompt. Test the prompt above as-is first — if it holds
the guardrails on mini, you halve both cost and latency.

---

## 9. Post-Call Data Extraction

This is how you get a usable record of every conversation without reading transcripts.
Add these fields:

| Field name | Type | Description to enter |
|---|---|---|
| `lead_captured` | Boolean | `True if the caller gave their contact details and agreed to a consultation.` |
| `service_interest` | String | `Which Alvis service the caller was most interested in. Empty if unclear.` |
| `caller_intent` | Enum | `One of: pricing, services, case_studies, existing_client_support, careers, spam, other` |
| `objection_raised` | String | `The main hesitation the caller expressed, if any. Empty if none.` |
| `call_summary` | String | `Three sentences summarizing what the caller wanted and what was agreed.` |
| `sentiment` | Enum | `One of: positive, neutral, negative` |

Review `caller_intent` weekly. If `pricing` dominates, the site isn't setting
expectations well enough before people reach the agent.

---

## 10. Security & Fallback Settings

- **Fallback voice** — set a second voice. If Cimo's provider has an outage the agent
  keeps working instead of dropping calls.
- **Opt-out sensitive data storage** — leave **Off** unless you have a specific
  compliance requirement; you lose transcripts and recordings, which you need for QA.
- **Secure URLs / allowed origins** — restrict to `https://alvismarketing.com` once
  the widget is live, so nobody else can burn your minutes with your agent ID.

---

## 11. Webhook Settings

Point at:

```
https://alvismarketing.com/api/retell/webhook
```

Subscribe to `call_analyzed` (fires after post-call extraction completes — this is the
one that carries the data from §9). `call_started` and `call_ended` are optional noise.

Verify the `X-Retell-Signature` header on every request. The route in the integration
does this.

---

## 12. MCPs

Leave empty. Nothing to connect yet.

---

## Publish

Test in the **Test Audio** panel first, specifically:
1. Ask "how much does SEO cost?" — it must NOT give a number.
2. Ask "can you guarantee I rank first on Google?" — it must say no.
3. Ask "what's your phone number?" — it must speak digits, not read "571".
4. Run the full lead flow and confirm `capture_lead` fires with all fields.

Only then hit **Publish**. Retell versions agents, so the website keeps using the last
published version until you publish again.
