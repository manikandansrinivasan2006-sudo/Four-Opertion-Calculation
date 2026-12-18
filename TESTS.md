# Calculator tests (Manikandan S)

Tested in headless Chromium.

| # | First | Operation | Second | Shown |
|---|---|---|---|---|
| 1 | 12 | Add | 8 | Result: 20 |
| 2 | 12 | Subtract | 8 | Result: 4 |
| 3 | 12 | Multiply | 8 | Result: 96 |
| 4 | 12 | Divide | 8 | Result: 1.5 |
| 5 | 12 | Divide | 0 | You cannot divide by zero. |

Extra check: a blank box shows "Enter a valid number in both boxes."

## What changed
Added four operation functions, input checks, a switch and messages.

## One decision (rewrite in your own words)
Inputs are checked before converting, because Number('') gives 0 and a blank box would otherwise count as zero.

## One thing I learned (write this yourself)
TODO
