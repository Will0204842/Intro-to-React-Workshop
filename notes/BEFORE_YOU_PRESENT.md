# Before You Present — Checklist

- [ ] Install a compatible current Node.js version **on your presenter laptop** (not required for attendees).
- [ ] In VS Code project root run `npm install` and `npm run dev` well before the session.
- [ ] Test all five `npm run step -- N` commands (N 0 to 4); check browser after each.
- [ ] End on step 4 and test Add / Solve / Unsolve / Remove.
- [ ] Put VS Code and browser side by side. Increase VS Code text size (Cmd+Plus on Mac) and browser zoom.
- [ ] Connect your projector and make sure the smallest code is still visible from the back of the room.
- [ ] Keep the `notes` guide open in a separate window and set presentation notifications to Do Not Disturb.
- [ ] Check that slides no longer ask attendees to install Node.js, scan QR codes or open their own laptops.
- [ ] Prepare the same terminal and browser tab in advance; npm dependencies need to be installed before the event.
- [ ] Test in advance with Wi-Fi off **after** installing dependencies. Vite can serve the local project offline once dependencies are available.
- [ ] Never distribute or include font files. Project uses fallbacks if the specified official fonts are not installed.

If the projector, code, or timing causes trouble, switch instantly to `npm run step -- 4`, run the completed features, and focus on explaining the concept rather than typing every line.
