// Hero graphic: parts of a neural network light up while a point moves from the middle of the
// shape along a curved path to the best corner. It loops, so it has a pause button (WCAG 2.2.2).
// With reduced motion set, the finished picture is shown and nothing moves.
(() => {
  const trail = document.getElementById("trail"), best = document.getElementById("best"),
        button = document.getElementById("pause");
  if (!trail || !button) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const P = trail.getAttribute("points").trim().split(" ").map((s) => s.split(",").map(Number));
  const at = [0]; // distance along the path at each point
  for (let i = 1; i < P.length; i++) at.push(at[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const total = at[at.length - 1], run = 4500, hold = 1500; // milliseconds per loop

  const move = (u) => {
    const d = total * (u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u)); // ease in and out
    let i = 1;
    while (i < P.length - 1 && at[i] < d) i++;
    const f = (d - at[i - 1]) / (at[i] - at[i - 1] || 1);
    const q = [0, 1].map((j) => P[i - 1][j] + (P[i][j] - P[i - 1][j]) * f);
    trail.setAttribute("points", [...P.slice(0, i), q].map((v) => v.join(",")).join(" "));
    best.setAttribute("transform", `translate(${q[0]} ${q[1]})`);
  };

  // Three patterns in turn; each sweeps from the first layer to the last.
  const cells = [...document.querySelectorAll(".net [data-w]")];
  const light = (u) => {
    const w = Math.min(Math.floor(u * 3), 2), reached = Math.floor((u * 3 - w) * 7);
    for (const el of cells) el.classList.toggle("on", el.dataset.w.includes(w) && el.dataset.l <= reached);
  };

  const draw = (u) => { move(u); light(u); };

  let elapsed = 0, last, frame = 0, paused = false;
  const step = (now) => {
    // Cap the gap so a hidden tab resumes where it left off.
    if (last !== undefined) elapsed = (elapsed + Math.min(now - last, 100)) % (run + hold);
    last = now;
    draw(Math.min(elapsed / run, 1));
    frame = requestAnimationFrame(step);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    last = undefined;
    button.hidden = still.matches;
    button.classList.toggle("paused", paused);
    button.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
    if (still.matches) draw(1);
    else if (!paused) frame = requestAnimationFrame(step);
  };
  button.addEventListener("click", () => { paused = !paused; sync(); });
  still.addEventListener("change", sync);
  sync();
})();
