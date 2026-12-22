# Writing the knowledge pack

The bot answers **only** from this file, so its quality decides the bot's quality. It's a plain text file, kept in the client's private folder.

## Rules of thumb

1. **Public facts only.** Anything in the file can end up in an answer. No internal rates, margins, unreleased plans or client names the client hasn't published.
2. **One fact per line**, in short plain sentences. Models answer best from crisp statements.
3. **Put a page link beside each topic**, e.g. `### Maintenance AI (https://acme.com/services/maintenance/)`. The bot then points visitors to the right page.
4. **Say what's not offered.** "We do not provide 24x7 phone support." "There is no phone number to share." This stops the bot guessing.
5. **Write the FAQ in the client's voice**, as `Q:` / `A:` pairs, in the first person plural ("we").
6. **Never name the bot in the third person** ("Aria does not…"); the bot would copy it. Write "We don't discuss prices in chat."
7. **Size:** 1,500-4,000 words. Every question sends the whole pack, so a 3,000-word pack costs roughly ₹0.05-0.10 per question with the default model.

## Suggested structure

```
# <Company> - knowledge pack
## About            (who, since when, where, what makes them different)
## Contact          (email, offices; what not to share)
## Services         (### one heading per service + link; what it is, technologies, who it suits)
## How we work      (engagement models, process, ownership of IP, NDA)
## Industries
## Case studies     (### client - outcome, 2-4 lines each, published ones only)
## People           (leadership as on the website)
## Frequently asked questions   (Q:/A: pairs)
## Careers          (one line pointing to the careers page)
## Website pages    (list of main URLs)
```

## Generating it automatically

If the client's site is built from data files (as novelty-data.com is, with Astro), generate the pack at build time so it never goes out of date. Nova's generator is `src/pages/api/nova/knowledge.txt.ts` in the novelty-data-website repository; copy its approach.

## Testing a new pack

Ask 10-20 real prospect questions, including:
- "What do you do?", a question about each service, "Who have you worked with?"
- "How much does it cost?" (no figures; hot lead)
- "Do you have an office in <city>?" (correct, or "I don't have that detail")
- Something not in the pack ("Do you do blockchain?"). The bot should say it doesn't have that detail rather than invent an answer.

If an answer is wrong, fix the pack. Don't add more rules to the prompt.
