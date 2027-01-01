# Reel short links

Short links for reels. Each is a 307 redirect (in `vercel.json`) to the app, tagged `utm_source=instagram&utm_medium=reel&utm_campaign=<code>`.

| Link | Goes to |
|---|---|
| koshfinance.com/go/gold | app.koshfinance.com/invest |
| koshfinance.com/go/time-machine | app.koshfinance.com/lab/time-machine |
| koshfinance.com/go/funds | app.koshfinance.com/markets |
| koshfinance.com/go/learn | app.koshfinance.com/learn |
| koshfinance.com/go/courses | app.koshfinance.com/courses |
| koshfinance.com/go/plus | app.koshfinance.com/plus |
| koshfinance.com/go/start | app.koshfinance.com/auth?signup=1 |
| koshfinance.com/go/fdr | app.koshfinance.com/bank-rates |
| koshfinance.com/go/scam | app.koshfinance.com/scam-spotter |
| koshfinance.com/go/iq | app.koshfinance.com/investing-iq |

`koshfinance.com/iq` goes to the same quiz, tagged as a plain short link, for bios and print.

To add one: add a redirect in `vercel.json` with the same UTM pattern, then list it here.
