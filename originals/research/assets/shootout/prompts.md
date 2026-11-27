# Image-model shoot-out: identical prompts (agy/Gemini vs Codex/OpenAI)

Run every prompt **verbatim** on each model, one image per prompt (plus at most one retry, logged).
Use the nearest supported aspect ratio and record the actual pixel size you got. Prompts 1–5 are for
T1 Rann (Kutchi embroidery); 6 is a demo photo for T2 Opening Credits; 7 tests consistency.
`#FF00FF` backgrounds are for colour-keying to alpha (green is a bad key on Indian textiles).

| #   | aspect                  | prompt                                                                                                                                                                                                                                                                                                                                                    |
| --- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 1:1                     | Hand-embroidered textile illustration of a full moon, cream and silver chain-stitch rays radiating outward, a ring of small round mirror discs (Kutchi abhla mirror-work) around it, visible thread texture, flat solid #FF00FF background, isolated, centered, no text                                                                                   |
| 2   | 16:9 (widest available) | Wide panorama of the white salt desert of Kutch at dusk, cracked hexagonal salt crust in the foreground, very low horizon, three small round mud huts (bhunga) with conical thatched roofs far left, rendered entirely as appliqué fabric and chain-stitch embroidery on deep indigo cloth, flat textile look with visible stitches, no people, no text   |
| 3   | 16:9 (widest available) | Front view of a Kutchi embroidered door hanging (toran): a row of triangular cloth flaps along a horizontal band, madder red, marigold and indigo thread, chain-stitch and mirror-work, 21 empty round mirror sockets evenly spaced, symmetrical, isolated on flat solid #FF00FF background, no text                                                      |
| 4   | 1:1                     | Circular appliqué textile portrait of an Indian bride and groom, bust-length, she in a red bandhani-dotted chaniya choli and odhni, he in a white kediyu and a red safa turban, chain-stitch outlines, small mirror accents on the border of the circle, warm and dignified expressions, flat solid #FF00FF background outside the circle, no text        |
| 5   | 1:1                     | Ring of eight garba dancers seen from slightly above, holding dandiya sticks mid-swing, embroidered textile style with chain-stitch outlines, madder red and indigo threads with small mirror accents, evenly spaced around an empty centre, isolated on flat solid #FF00FF background, no text                                                           |
| 6   | 3:2                     | Candid editorial photograph of a young South Asian couple laughing together on a city rooftop at blue hour, 35mm film look, soft grain, shallow depth of field, muted warm tones, no text, no logos                                                                                                                                                       |
| 7   | 1:1                     | Using image 4 as the reference for the same two people and the same embroidery style: circular appliqué textile portrait of the same bride and groom, now side by side exchanging flower garlands (varmala), same outfits, same border, flat solid #FF00FF background, no text. (If the model can't take a reference image, run it text-only and say so.) |

## What to log per image (results.md in your subfolder)

file · model/tool · requested vs actual size · time taken · retries · quota/limit messages · notes on:
style fidelity (does it read as real Kutchi embroidery?), cultural accuracy (outfits, huts, garba), clean
flat background for keying, detail at 100 %, artefacts (text, extra fingers, warped mirrors), and for 7,
identity/style consistency with 4.
