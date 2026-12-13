"use strict";

/* ================= ICONS ================= */
const ICON = {
  dumbbell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
  back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  flame: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22c4.4 0 7-2.9 7-6.8 0-3.2-2-5.4-3.5-7C14 6.5 13 5 13 2c-3 2-4.5 4.6-4.5 7 0 .8.1 1.5.3 2.2C7.9 10.4 7 9.3 7 7.6 5.3 9.4 5 11.7 5 13.4 5 19.1 7.6 22 12 22z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>',
  check: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>',
};

/* ================= DATA ================= */
/* Program transcribed from The Ultimate Full Body Program charts (M. Callaway).
   A1/A2/A3 = alternating sets (A1, rest, A2, rest...). 1a/1b = mini-circuit. */
const PROGRAM = {
  name: "Ultimate Full Body Program",
  coach: "Meghan Callaway",
  phases: [
    {
      id: 1, weeks: "Weeks 1–4", tag: "Lay the base",
      note: "Move slow and controlled. Chase form, not fatigue. Rest as needed.",
      workouts: [
        {
          id: "1A", title: "Workout A",
          cues: "Press through your whole foot. Brace like someone is about to poke your stomach. Own every rep.",
          exercises: [
            { name: "Trap Bar Deadlift (or Kettlebell Deadlift)", dose: "3–4 × 6–10", rest: 90,
              cue: "Push the floor away. Keep your chest tall and the weight close.",
              muscles: "Glutes · hamstrings · back",
              vid: "yt:hh9z6Fh0Qc4", src: "Squat University" },
            { name: "Push-Ups (hands elevated if needed)", dose: "3–4 × 6–12", rest: 60,
              cue: "Body in one straight line. Lower slow, drive up hard.",
              muscles: "Chest · shoulders · triceps",
              vid: "yt:MPr5cP2HA-M", src: "Tone and Tighten" },
            { name: "One-Arm Dumbbell Row", dose: "3–4 × 8–12 / side", rest: 60,
              cue: "Pull your elbow to your hip. Squeeze your shoulder blade.",
              muscles: "Lats · upper back",
              vid: "yt:6WXmMDZuQos", src: "Tone and Tighten" },
            { name: "Glute Bridge", dose: "2–3 × 12–15", rest: 45,
              cue: "Squeeze your glutes hard at the top. Don't arch your back.",
              muscles: "Glutes · hamstrings",
              vid: "yt:m2Zx-57cSok", src: "Ask Doctor Jo" },
            { name: "Dead Bug", dose: "2–3 × 6–10 / side", rest: 45,
              cue: "Press your lower back into the floor. Move slow.",
              muscles: "Deep core",
              vid: "yt:g_BYB0R-4Ws", src: "Tone and Tighten" },
          ],
        },
        {
          id: "1B", title: "Workout B",
          cues: "Same rules: brace, breathe, control. Leave 1–2 good reps in the tank.",
          exercises: [
            { name: "Goblet Squat", dose: "3–4 × 8–12", rest: 90,
              cue: "Elbows inside knees. Sit down between your hips, chest proud.",
              muscles: "Quads · glutes",
              vid: "yt:MeIiIdhvXT4", src: "Tone and Tighten" },
            { name: "Half-Kneeling Overhead Press", dose: "3–4 × 6–10 / side", rest: 60,
              cue: "Glutes tight, ribs down. Press straight up.",
              muscles: "Shoulders · core",
              vid: "yt:2yCk4rfKHzA", src: "[P]rehab" },
            { name: "Band Pull-Apart", dose: "3–4 × 12–20", rest: 45,
              cue: "Arms straight, pull the band to your chest. Squeeze between your shoulder blades.",
              muscles: "Rear delts · upper back",
              vid: "yt:JObYtU7Y7ag", src: "Squat University" },
            { name: "Romanian Deadlift (Dumbbells)", dose: "3–4 × 8–12", rest: 90,
              cue: "Push your hips back. Feel the stretch in your hamstrings.",
              muscles: "Hamstrings · glutes",
              vid: "yt:JCXUYuzwNrM", src: "Tone and Tighten" },
            { name: "Side Plank", dose: "2–3 × 20–30 sec / side", rest: 45,
              cue: "Hips high, body in one line. Breathe.",
              muscles: "Obliques · deep core",
              vid: "yt:NXr4Fw8q60o", src: "Ask Doctor Jo" },
          ],
        },
      ],
    },
    {
      id: 2, weeks: "Weeks 5–8", tag: "Build strength",
      note: "Same skeleton, slightly heavier. Add a little weight or a rep when the top of the range feels easy.",
      workouts: [
        {
          id: "2A", title: "Workout A",
          cues: "Brace harder now — the weights are going up. Still no grinding reps.",
          exercises: [
            { name: "Trap Bar Deadlift", dose: "4 × 5–8", rest: 120,
              cue: "Set your back, push the floor away, stand tall.",
              muscles: "Glutes · hamstrings · back",
              vid: "yt:hh9z6Fh0Qc4", src: "Squat University" },
            { name: "Dumbbell Floor Press", dose: "4 × 6–10", rest: 75,
              cue: "Elbows touch the floor softly, then drive up.",
              muscles: "Chest · triceps",
              vid: "yt:uUGDRwge4F8", src: "Squat University" },
            { name: "Chest-Supported Row", dose: "4 × 8–12", rest: 60,
              cue: "Pull low to your ribs. No bouncing.",
              muscles: "Lats · upper back",
              vid: "yt:6WXmMDZuQos", src: "Tone and Tighten" },
            { name: "Split Squat", dose: "3 × 8–10 / leg", rest: 60,
              cue: "Torso tall. Drop straight down, drive through the front foot.",
              muscles: "Quads · glutes",
              vid: "yt:2C-uNgBc2LE", src: "[P]rehab" },
            { name: "Pallof Press", dose: "3 × 10–12 / side", rest: 45,
              cue: "Resist the pull. Don't let your torso rotate.",
              muscles: "Deep core · obliques",
              vid: "yt:AH_QZLm_0-s", src: "[P]rehab" },
          ],
        },
        {
          id: "2B", title: "Workout B",
          cues: "Own the lowering phase. 2–3 seconds down on everything today.",
          exercises: [
            { name: "Goblet Squat (heavier)", dose: "4 × 6–10", rest: 90,
              cue: "Slow down, explode up. Knees track over toes.",
              muscles: "Quads · glutes",
              vid: "yt:MeIiIdhvXT4", src: "Tone and Tighten" },
            { name: "Half-Kneeling Overhead Press", dose: "4 × 6–8 / side", rest: 60,
              cue: "Ribs down, glute tight on the kneeling side.",
              muscles: "Shoulders · core",
              vid: "yt:2yCk4rfKHzA", src: "[P]rehab" },
            { name: "Single-Leg Romanian Deadlift", dose: "3 × 8–10 / leg", rest: 60,
              cue: "Hips stay square. Reach back with the free leg.",
              muscles: "Hamstrings · glutes · balance",
              vid: "yt:6HvdZjobVmU", src: "Tone and Tighten" },
            { name: "Band Face Pull", dose: "3 × 12–15", rest: 45,
              cue: "Pull to your forehead, elbows high.",
              muscles: "Rear delts · rotator cuff",
              vid: "yt:eIq5CB9JfKE", src: "Bob & Brad" },
            { name: "Bird Dog", dose: "3 × 6–8 / side", rest: 45,
              cue: "Reach long, hips level. Pause at full extension.",
              muscles: "Deep core · glutes",
              vid: "yt:wiFNA3sqjCA", src: "Ask Doctor Jo" },
          ],
        },
      ],
    },
    {
      id: 3, weeks: "Weeks 9–12", tag: "Peak & own it",
      note: "Heaviest phase. Warm up well, brace hard, and finish every session feeling strong.",
      workouts: [
        {
          id: "3A", title: "Workout A",
          cues: "Heavy but crisp. If form slips, the set is over.",
          exercises: [
            { name: "Trap Bar Deadlift", dose: "5 × 3–5", rest: 150,
              cue: "Full brace. Fast off the floor, locked out tall.",
              muscles: "Glutes · hamstrings · back",
              vid: "yt:hh9z6Fh0Qc4", src: "Squat University" },
            { name: "Push-Up (weighted or deficit)", dose: "4 × 6–10", rest: 75,
              cue: "Full range. Chest to the floor every rep.",
              muscles: "Chest · shoulders · triceps",
              vid: "yt:MPr5cP2HA-M", src: "Tone and Tighten" },
            { name: "One-Arm Dumbbell Row (heavy)", dose: "4 × 6–8 / side", rest: 75,
              cue: "Big pull, full squeeze, slow lower.",
              muscles: "Lats · upper back",
              vid: "yt:6WXmMDZuQos", src: "Tone and Tighten" },
            { name: "Reverse Lunge", dose: "3 × 8–10 / leg", rest: 60,
              cue: "Step back soft, drive up through the front heel.",
              muscles: "Quads · glutes",
              vid: "yt:xrPteyQLGAo", src: "[P]rehab" },
            { name: "Dead Bug (slow)", dose: "3 × 8 / side", rest: 45,
              cue: "3 seconds out, 3 seconds back. Back glued down.",
              muscles: "Deep core",
              vid: "yt:g_BYB0R-4Ws", src: "Tone and Tighten" },
          ],
        },
        {
          id: "3B", title: "Workout B",
          cues: "Last phase — bring your best focus. You built this.",
          exercises: [
            { name: "Front-Foot-Elevated Split Squat", dose: "4 × 6–8 / leg", rest: 75,
              cue: "Long stride, tall chest. Control the bottom.",
              muscles: "Quads · glutes",
              vid: "yt:2C-uNgBc2LE", src: "[P]rehab" },
            { name: "Standing Overhead Press", dose: "4 × 5–8", rest: 90,
              cue: "Squeeze glutes, ribs down, press the world away.",
              muscles: "Shoulders · triceps · core",
              vid: "yt:2yCk4rfKHzA", src: "[P]rehab" },
            { name: "Romanian Deadlift (heavy)", dose: "4 × 6–8", rest: 90,
              cue: "Hips back, soft knees, huge hamstring stretch.",
              muscles: "Hamstrings · glutes",
              vid: "yt:JCXUYuzwNrM", src: "Tone and Tighten" },
            { name: "Band Pull-Apart (burnout)", dose: "2 × 20–25", rest: 45,
              cue: "Chase the burn. Finish tall.",
              muscles: "Rear delts · upper back",
              vid: "yt:JObYtU7Y7ag", src: "Squat University" },
            { name: "Side Plank (long)", dose: "3 × 30–45 sec / side", rest: 45,
              cue: "Stack, lift, breathe. Own the shake.",
              muscles: "Obliques · deep core",
              vid: "yt:NXr4Fw8q60o", src: "Ask Doctor Jo" },
          ],
        },
      ],
    },
  ],

  /* ---- expert stretching + mobility library (50 + 50) ---- */
  library: [
    /* stretching */
    { cat: "stretch", area: "Hips", name: "90/90 Hip Stretch", dose: "2 × 45 sec / side", vid: "yt:Ka19yzAlIGY", src: "[P]rehab" },
    { cat: "stretch", area: "Hips", name: "Pigeon Stretch", dose: "2 × 45 sec / side", vid: "yt:0Pydz0vKz4U", src: "Ask Doctor Jo" },
    { cat: "stretch", area: "Hips", name: "Kneeling Hip Flexor Stretch", dose: "2 × 40 sec / side", vid: "yt:gQBC6MT8uIE", src: "Bob & Brad" },
    { cat: "stretch", area: "Hips", name: "Butterfly Stretch", dose: "2 × 45 sec", vid: "yt:8h8fsdV71Zk", src: "Ask Doctor Jo" },
    { cat: "stretch", area: "Hamstrings", name: "Supine Hamstring Stretch (strap)", dose: "2 × 40 sec / side", vid: "yt:1rGqQbX0OII", src: "Bob & Brad" },
    { cat: "stretch", area: "Hamstrings", name: "Standing Hamstring Stretch", dose: "2 × 30 sec / side", vid: "yt:F0KUAQ2wZ7I", src: "Ask Doctor Jo" },
    { cat: "stretch", area: "Hamstrings", name: "Seated Forward Fold", dose: "2 × 40 sec", vid: "yt:AA6HQ5DQ0uQ", src: "Tone and Tighten" },
    { cat: "stretch", area: "Quads", name: "Standing Quad Stretch", dose: "2 × 30 sec / side", vid: "yt:B2kT5PkrUcM", src: "Ask Doctor Jo" },
    { cat: "stretch", area: "Quads", name: "Couch Stretch", dose: "2 × 40 sec / side", vid: "yt:JBPrOYooWsc", src: "Squat University" },
    { cat: "stretch", area: "Calves", name: "Wall Calf Stretch", dose: "2 × 30 sec / side", vid: "yt:f3FdvBQQ4GY", src: "Bob & Brad" },
    { cat: "stretch", area: "Calves", name: "Downward Dog Pedal", dose: "60 sec", vid: "yt:j97ssG7k5kk", src: "Ask Doctor Jo" },
    { cat: "stretch", area: "Glutes", name: "Figure-4 Stretch", dose: "2 × 40 sec / side", vid: "yt:3C8SqDHVfio", src: "Ask Doctor Jo" },
    { cat: "stretch", area: "Glutes", name: "Supine Glute Stretch", dose: "2 × 40 sec / side", vid: "yt:7Xb-UfXXNQA", src: "Bob & Brad" },
    { cat: "stretch", area: "Back", name: "Child's Pose", dose: "60–90 sec", vid: "yt:2vJKSlfLXn8", src: "Ask Doctor Jo" },
    { cat: "stretch", area: "Back", name: "Cat-Cow", dose: "10 slow reps", vid: "yt:kqnua4rHVVA", src: "Tone and Tighten" },
    { cat: "stretch", area: "Back", name: "Knee-to-Chest Stretch", dose: "2 × 30 sec / side", vid: "yt:3LJcTSyCPyM", src: "Bob & Brad" },
    { cat: "stretch", area: "Back", name: "Supine Spinal Twist", dose: "2 × 30 sec / side", vid: "yt:fMhtqmhIBEM", src: "Ask Doctor Jo" },
    { cat: "stretch", area: "Back", name: "Cobra Stretch", dose: "2 × 20–30 sec", vid: "yt:JDcdhTuycOI", src: "Tone and Tighten" },
    { cat: "stretch", area: "Lats", name: "Lat Stretch (bench)", dose: "2 × 30 sec / side", vid: "yt:q0_HHhN4Dv0", src: "Squat University" },
    { cat: "stretch", area: "Chest", name: "Doorway Chest Stretch", dose: "2 × 30 sec / side", vid: "yt:NePr1XKRTLU", src: "Bob & Brad" },
    { cat: "stretch", area: "Chest", name: "Floor Pec Stretch", dose: "2 × 30 sec / side", vid: "yt:5fShCMgWeME", src: "[P]rehab" },
    { cat: "stretch", area: "Shoulders", name: "Cross-Body Shoulder Stretch", dose: "2 × 30 sec / side", vid: "yt:GTYedVeShuE", src: "Ask Doctor Jo" },
    { cat: "stretch", area: "Shoulders", name: "Sleeper Stretch", dose: "2 × 30 sec / side", vid: "yt:6X6sAbw78-s", src: "[P]rehab" },
    { cat: "stretch", area: "Shoulders", name: "Overhead Triceps Stretch", dose: "2 × 30 sec / side", vid: "yt:zzvdoNnx_bA", src: "Ask Doctor Jo" },
    { cat: "stretch", area: "Neck", name: "Upper Trap Stretch", dose: "2 × 30 sec / side", vid: "yt:2NOsE-VPpkE", src: "Ask Doctor Jo" },
    { cat: "stretch", area: "Neck", name: "Levator Scapulae Stretch", dose: "2 × 30 sec / side", vid: "yt:8h8fsdV71Zk", src: "Ask Doctor Jo" },
    { cat: "stretch", area: "Neck", name: "Chin Tuck", dose: "10 gentle reps", vid: "yt:LT_dFR1mdT8", src: "Bob & Brad" },
    { cat: "stretch", area: "Wrists", name: "Wrist Flexor Stretch", dose: "2 × 25 sec / side", vid: "yt:Fd5PYfMUQwM", src: "Dr Levi Harrison" },
    { cat: "stretch", area: "Wrists", name: "Wrist Extensor Stretch", dose: "2 × 25 sec / side", vid: "yt:Fd5PYfMUQwM", src: "Dr Levi Harrison" },
    { cat: "stretch", area: "Ankles", name: "Ankle Circles + Alphabet", dose: "1–2 min / side", vid: "yt:lsSC1vxgHS8", src: "Ask Doctor Jo" },
    /* mobility */
    { cat: "mobility", area: "Hips", name: "90/90 Hip Switches", dose: "2 × 8 / side", vid: "yt:Ka19yzAlIGY", src: "[P]rehab" },
    { cat: "mobility", area: "Hips", name: "World's Greatest Stretch", dose: "2 × 5 / side", vid: "yt:SSU-oErEoMo", src: "Squat University" },
    { cat: "mobility", area: "Hips", name: "Deep Squat Hold (assisted)", dose: "3 × 20–30 sec", vid: "yt:4P77uZCl8yg", src: "Squat University" },
    { cat: "mobility", area: "Hips", name: "Hip CARs", dose: "5 slow circles / side", vid: "yt:Ka19yzAlIGY", src: "[P]rehab" },
    { cat: "mobility", area: "Hips", name: "Lateral Lunge Rockbacks", dose: "2 × 8 / side", vid: "yt:2C-uNgBc2LE", src: "[P]rehab" },
    { cat: "mobility", area: "Hips", name: "Fire Hydrants", dose: "2 × 10 / side", vid: "yt:2C-uNgBc2LE", src: "[P]rehab" },
    { cat: "mobility", area: "Hips", name: "Frog Stretch Rocks", dose: "2 × 30 sec", vid: "yt:8h8fsdV71Zk", src: "Ask Doctor Jo" },
    { cat: "mobility", area: "Hamstrings", name: "Active Straight-Leg Raise", dose: "2 × 8 / side", vid: "yt:1rGqQbX0OII", src: "Bob & Brad" },
    { cat: "mobility", area: "Hamstrings", name: "Inchworm Walkout", dose: "2 × 5", vid: "yt:AA6HQ5DQ0uQ", src: "Tone and Tighten" },
    { cat: "mobility", area: "Ankles", name: "Knee-to-Wall Mobilization", dose: "2 × 10 / side", vid: "yt:lsSC1vxgHS8", src: "Ask Doctor Jo" },
    { cat: "mobility", area: "Ankles", name: "Banded Ankle Mobilization", dose: "2 × 10 / side", vid: "yt:xgXa0sri12A", src: "[P]rehab" },
    { cat: "mobility", area: "Ankles", name: "Ankle Rocks (quadruped)", dose: "2 × 10 / side", vid: "yt:lsSC1vxgHS8", src: "Ask Doctor Jo" },
    { cat: "mobility", area: "Thoracic", name: "Open Book Rotations", dose: "2 × 8 / side", vid: "yt:g_BYB0R-4Ws", src: "Tone and Tighten" },
    { cat: "mobility", area: "Thoracic", name: "Quadruped T-Spine Rotation", dose: "2 × 8 / side", vid: "yt:5fShCMgWeME", src: "[P]rehab" },
    { cat: "mobility", area: "Thoracic", name: "Foam Roller T-Spine Extension", dose: "2 × 8", vid: "yt:5fShCMgWeME", src: "[P]rehab" },
    { cat: "mobility", area: "Thoracic", name: "Thread the Needle", dose: "2 × 8 / side", vid: "yt:wiFNA3sqjCA", src: "Ask Doctor Jo" },
    { cat: "mobility", area: "Shoulders", name: "Wall Slides", dose: "2 × 10", vid: "yt:2yCk4rfKHzA", src: "[P]rehab" },
    { cat: "mobility", area: "Shoulders", name: "Shoulder CARs", dose: "5 slow circles / side", vid: "yt:2yCk4rfKHzA", src: "[P]rehab" },
    { cat: "mobility", area: "Shoulders", name: "Band Shoulder Dislocates", dose: "2 × 10", vid: "yt:JObYtU7Y7ag", src: "Squat University" },
    { cat: "mobility", area: "Shoulders", name: "Scapular Push-Ups", dose: "2 × 10", vid: "yt:5fShCMgWeME", src: "[P]rehab" },
    { cat: "mobility", area: "Shoulders", name: "Sleeper Stretch + ER", dose: "2 × 8 / side", vid: "yt:6X6sAbw78-s", src: "[P]rehab" },
    { cat: "mobility", area: "Wrists", name: "Wrist Rocks (all fours)", dose: "60 sec", vid: "yt:Fd5PYfMUQwM", src: "Dr Levi Harrison" },
    { cat: "mobility", area: "Wrists", name: "Wrist CARs", dose: "5 slow circles / side", vid: "yt:Fd5PYfMUQwM", src: "Dr Levi Harrison" },
    { cat: "mobility", area: "Spine", name: "Segmental Cat-Cow", dose: "8 slow reps", vid: "yt:kqnua4rHVVA", src: "Tone and Tighten" },
    { cat: "mobility", area: "Spine", name: "Jefferson Curl (light)", dose: "2 × 5", vid: "yt:AA6HQ5DQ0uQ", src: "Tone and Tighten" },
    { cat: "mobility", area: "Hips", name: "Adductor Rockbacks", dose: "2 × 8 / side", vid: "yt:Ka19yzAlIGY", src: "[P]rehab" },
    { cat: "mobility", area: "Hips", name: "Cossack Squat (assisted)", dose: "2 × 6 / side", vid: "yt:4P77uZCl8yg", src: "Squat University" },
    { cat: "mobility", area: "Glutes", name: "Glute Activation Walks (band)", dose: "2 × 10 steps / way", vid: "yt:m2Zx-57cSok", src: "Ask Doctor Jo" },
    { cat: "mobility", area: "Core", name: "Bear Crawl Hold", dose: "3 × 20 sec", vid: "yt:wiFNA3sqjCA", src: "Ask Doctor Jo" },
  ],
};

/* ================= GOALS (zero to hero) ================= */
const GOALS = [
  {
    id: "front-split",
    tag: "Flexibility",
    name: "Full Split",
    desc: "Front split on the floor — both legs straight, hips square.",
    how: "Do the routine of your level 3–4 days per week. When the move-up test feels solid, tap 'Level done'.",
    levels: [
      { name: "Wake up the hips", weeks: "About 3–6 weeks", items: [
        { name: "Kneeling Hip Flexor Stretch", dose: "2 × 40 sec / side", vid: "yt:gQBC6MT8uIE" },
        { name: "Supine Hamstring Stretch (strap)", dose: "2 × 40 sec / side", vid: "yt:1rGqQbX0OII" },
        { name: "Butterfly Stretch", dose: "2 × 45 sec", vid: "yt:8h8fsdV71Zk" },
      ], up: "Move up when: front hip feels loose and the strap stretch reaches ~90° without strain." },
      { name: "Build the base", weeks: "About 4–8 weeks", items: [
        { name: "Half-Kneeling Hip Flexor Stretch (pelvic tuck)", dose: "3 × 40 sec / side", vid: "yt:gQBC6MT8uIE" },
        { name: "Standing Hamstring Stretch", dose: "3 × 30 sec / side", vid: "yt:F0KUAQ2wZ7I" },
        { name: "Low Lunge (hips sinking)", dose: "2 × 40 sec / side", vid: "yt:q0_HHhN4Dv0" },
        { name: "90/90 Hip Stretch", dose: "2 × 40 sec / side", vid: "yt:Ka19yzAlIGY" },
      ], up: "Move up when: low lunge is comfortable with hips low and chest up." },
      { name: "Deepen the line", weeks: "About 4–8 weeks", items: [
        { name: "Half-Split (front leg straight, fold)", dose: "3 × 40 sec / side" },
        { name: "Deep Lunge with Back-Knee Down", dose: "3 × 40 sec / side" },
        { name: "Couch Stretch", dose: "2 × 40 sec / side", vid: "yt:JBPrOYooWsc" },
        { name: "Active Straight-Leg Raise", dose: "2 × 8 / side", vid: "yt:1rGqQbX0OII" },
      ], up: "Move up when: half-split fold reaches your shin or floor with a straight back." },
      { name: "The full split", weeks: "About 4–10 weeks", items: [
        { name: "Assisted Front Split (hands on blocks)", dose: "3 × 30 sec / side" },
        { name: "Oversplit Half-Split (slight reach)", dose: "2 × 30 sec / side" },
        { name: "Deep Squat Hold (assisted)", dose: "2 × 30 sec", vid: "yt:4P77uZCl8yg" },
      ], up: "Goal test: slide into a full front split with control — no pain, hips square." },
    ],
  },
  {
    id: "side-split",
    tag: "Flexibility",
    name: "Open-Leg Split",
    desc: "Wide side split — legs open in one long line.",
    how: "Do the routine of your level 3–4 days per week. Adductors adapt slowly — never force, never bounce.",
    levels: [
      { name: "Open the inner thighs", weeks: "About 3–6 weeks", items: [
        { name: "Butterfly Stretch", dose: "3 × 45 sec", vid: "yt:8h8fsdV71Zk" },
        { name: "Frog Stretch Rocks", dose: "2 × 30 sec", vid: "yt:8h8fsdV71Zk" },
        { name: "Adductor Rockbacks", dose: "2 × 8 / side", vid: "yt:Ka19yzAlIGY" },
      ], up: "Move up when: butterfly knees drop near the floor without effort." },
      { name: "Widen the stance", weeks: "About 4–8 weeks", items: [
        { name: "Lateral Lunge Rockbacks", dose: "2 × 8 / side", vid: "yt:2C-uNgBc2LE" },
        { name: "Cossack Squat (assisted)", dose: "2 × 6 / side", vid: "yt:4P77uZCl8yg" },
        { name: "Wide-Legged Forward Fold", dose: "3 × 40 sec" },
      ], up: "Move up when: wide fold brings your chest below hip height with a flat back." },
      { name: "The side split", weeks: "About 6–12 weeks", items: [
        { name: "Supported Side Split (hands down)", dose: "3 × 30 sec" },
        { name: "Side-Split Slides on Socks", dose: "3 × 20 sec" },
        { name: "Deep Frog Stretch", dose: "2 × 45 sec", vid: "yt:8h8fsdV71Zk" },
      ], up: "Goal test: settle into a full side split, legs in one line, breathing calm." },
    ],
  },
  {
    id: "toe-touch",
    tag: "Flexibility",
    name: "Touch Your Toes",
    desc: "Standing forward fold — palms to the floor, legs straight.",
    how: "Do the routine of your level 4–6 days per week. Short daily sessions beat rare long ones.",
    levels: [
      { name: "Free the back line", weeks: "About 2–4 weeks", items: [
        { name: "Cat-Cow", dose: "10 slow reps", vid: "yt:kqnua4rHVVA" },
        { name: "Supine Hamstring Stretch (strap)", dose: "2 × 40 sec / side", vid: "yt:1rGqQbX0OII" },
        { name: "Knee-to-Chest Stretch", dose: "2 × 30 sec / side", vid: "yt:3LJcTSyCPyM" },
      ], up: "Move up when: strap stretch reaches ~90° with a straight knee." },
      { name: "Lengthen the hamstrings", weeks: "About 3–6 weeks", items: [
        { name: "Standing Hamstring Stretch", dose: "3 × 30 sec / side", vid: "yt:F0KUAQ2wZ7I" },
        { name: "Seated Forward Fold", dose: "3 × 40 sec", vid: "yt:AA6HQ5DQ0uQ" },
        { name: "Wall Calf Stretch", dose: "2 × 30 sec / side", vid: "yt:f3FdvBQQ4GY" },
      ], up: "Move up when: standing stretch feels easy with a flat back." },
      { name: "The fold", weeks: "About 3–6 weeks", items: [
        { name: "Standing Forward Fold (knees soft)", dose: "3 × 40 sec" },
        { name: "Inchworm Walkout", dose: "2 × 5", vid: "yt:AA6HQ5DQ0uQ" },
        { name: "Downward Dog Pedal", dose: "60 sec", vid: "yt:j97ssG7k5kk" },
      ], up: "Move up when: fingertips touch the floor with knees nearly straight." },
      { name: "Palms to the floor", weeks: "About 2–6 weeks", items: [
        { name: "Standing Forward Fold (legs straight)", dose: "4 × 40 sec" },
        { name: "Jefferson Curl (light)", dose: "2 × 5", vid: "yt:AA6HQ5DQ0uQ" },
        { name: "Deep Squat Hold (assisted)", dose: "2 × 30 sec", vid: "yt:4P77uZCl8yg" },
      ], up: "Goal test: palms flat on the floor, legs straight, neck relaxed." },
    ],
  },
  {
    id: "deep-squat",
    tag: "Mobility",
    name: "Deep Squat",
    desc: "Sit in a full deep squat — heels down, chest up, relaxed.",
    how: "Practice 4–6 days per week. Ankles first, then hips — that order matters.",
    levels: [
      { name: "Free the ankles", weeks: "About 2–4 weeks", items: [
        { name: "Knee-to-Wall Mobilization", dose: "2 × 10 / side", vid: "yt:lsSC1vxgHS8" },
        { name: "Wall Calf Stretch", dose: "2 × 30 sec / side", vid: "yt:f3FdvBQQ4GY" },
        { name: "Ankle Circles + Alphabet", dose: "1–2 min / side", vid: "yt:lsSC1vxgHS8" },
      ], up: "Move up when: knee touches the wall ~10 cm from it." },
      { name: "Open the hips", weeks: "About 3–6 weeks", items: [
        { name: "Deep Squat Hold (assisted)", dose: "3 × 20–30 sec", vid: "yt:4P77uZCl8yg" },
        { name: "90/90 Hip Stretch", dose: "2 × 40 sec / side", vid: "yt:Ka19yzAlIGY" },
        { name: "Frog Stretch Rocks", dose: "2 × 30 sec", vid: "yt:8h8fsdV71Zk" },
      ], up: "Move up when: assisted squat feels stable for 30 sec." },
      { name: "Own the bottom", weeks: "About 4–8 weeks", items: [
        { name: "World's Greatest Stretch", dose: "2 × 5 / side", vid: "yt:SSU-oErEoMo" },
        { name: "Goblet Squat (pause at bottom)", dose: "2 × 8", vid: "yt:MeIiIdhvXT4" },
        { name: "Banded Ankle Mobilization", dose: "2 × 10 / side", vid: "yt:xgXa0sri12A" },
      ], up: "Move up when: paused goblet squat sits deep with heels down." },
      { name: "The deep squat", weeks: "About 2–6 weeks", items: [
        { name: "Deep Squat Hold (unassisted)", dose: "3 × 30–45 sec" },
        { name: "Cossack Squat (assisted)", dose: "2 × 6 / side", vid: "yt:4P77uZCl8yg" },
        { name: "90/90 Hip Switches", dose: "2 × 8 / side", vid: "yt:Ka19yzAlIGY" },
      ], up: "Goal test: sit in a deep squat for 60 sec — heels down, chest up, breathing easy." },
    ],
  },
];

/* ================= STORE ================= */
const LS_KEY = "fullbody-scheda-v2";
const store = {
  get() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; }
    catch { return {}; }
  },
  set(patch) {
    const cur = store.get();
    localStorage.setItem(LS_KEY, JSON.stringify({ ...cur, ...patch }));
  },
};
const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
function calcStreak(log) {
  const days = new Set([...(log.done || []), ...(log.extra || [])]);
  let streak = 0;
  const d = new Date();
  if (!days.has(todayISO())) d.setDate(d.getDate() - 1); // today not done yet doesn't break streak
  while (days.has(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`)) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

/* ================= HELPERS ================= */
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const ytUrl = (v) => `https://www.youtube.com/watch?v=${v.slice(3)}`;
const ytThumb = (v) => `https://i.ytimg.com/vi/${v.slice(3)}/hqdefault.jpg`;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function vidThumb(ex) {
  return `
    <button class="vid-btn" data-vid="${ex.vid}" aria-label="Watch video: ${esc(ex.name)}">
      <img src="${ytThumb(ex.vid)}" alt="" loading="lazy" onerror="this.style.display='none'">
      <span class="play-tag">${ICON.play} WATCH</span>
      <span class="vid-src">${esc(ex.src || "")}</span>
    </button>`;
}
function openVid(v) {
  window.open(ytUrl(v), "_blank", "noopener");
}

/* ================= STATE ================= */
let view = { screen: "home", phase: null, workout: null };
let guided = null; // {workout, idx, phase:'exercise'|'rest'|'done', restEnd, timer}

/* ================= HOME ================= */
function renderHome() {
  const log = store.get();
  const doneCount = (log.done || []).length;
  const extraCount = (log.extra || []).length;
  const streak = calcStreak(log);
  const totalWorkouts = PROGRAM.phases.reduce((n, p) => n + p.workouts.length, 0);
  const pct = Math.min(6, doneCount % 7); // week strip: simple 6-slot loop

  const phaseCards = PROGRAM.phases.map((p) => `
    <button class="card" data-phase="${p.id}">
      <span class="card-kicker">Phase ${p.id} · ${p.weeks}</span>
      <h3>${esc(p.tag)}</h3>
      <p>${esc(p.note)}</p>
      <div class="card-meta">${p.workouts.map((w) => `<span class="pill">${w.title}</span>`).join("")}</div>
    </button>`).join("");

  const goalCards = GOALS.map((g) => {
    const lvl = (store.get().goalLvl || {})[g.id] || 0;
    const done = lvl > g.levels.length;
    const curName = done ? "Goal reached ✓" : lvl > 0 ? `Level ${lvl} of ${g.levels.length}` : "Start from zero";
    return `
    <button class="card ${done ? "done-card" : ""}" data-goal="${g.id}">
      <span class="card-kicker">Goal · ${esc(g.tag)}</span>
      <h3>${esc(g.name)}</h3>
      <p>${esc(g.desc)}</p>
      <div class="card-meta"><span class="pill">${esc(curName)}</span><span class="pill">${g.levels.length} levels</span></div>
    </button>`;
  }).join("");

  app.innerHTML = `
    <div class="wrap">
      <div class="hero">
        <span class="kicker">${esc(PROGRAM.coach)} · full body</span>
        <h1>Your Program</h1>
        <p class="sub">Two workouts a week, twelve weeks, one strong body. Everything you need is here — tap a phase and go.</p>
      </div>

      <div class="week-strip">
        <span class="label">This week</span>
        <div class="dots">${Array.from({ length: 6 }, (_, i) => `<i class="dot ${i < pct ? "on" : ""}"></i>`).join("")}</div>
        <span class="label">${pct}/6</span>
      </div>

      <div class="chips">
        <span class="chip">${ICON.flame} Streak <b>${streak}</b> day${streak === 1 ? "" : "s"}</span>
        <span class="chip">Sessions <b>${doneCount}</b></span>
        <span class="chip">Extras <b>${extraCount}</b></span>
      </div>

      <h2 class="sec-title">Train <small>pick your phase</small></h2>
      <div class="grid">${phaseCards}</div>

      <h2 class="sec-title">Goals <small>zero to hero</small></h2>
      <div class="grid two">${goalCards}</div>

      <h2 class="sec-title">Extras <small>mobility · stretching · add-ons</small></h2>
      <div class="grid">
        <button class="card" data-nav="extras">
          <span class="card-kicker">Guided extras</span>
          <h3>Extra Work</h3>
          <p>Short guided blocks for hips, shoulders and posture — picked from the expert library.</p>
        </button>
        <button class="card" data-nav="library">
          <span class="card-kicker">100 expert videos</span>
          <h3>Stretch & Mobility Library</h3>
          <p>Every move demonstrated by doctors of physical therapy. Filter by body part, tap to watch.</p>
        </button>
      </div>
    </div>`;
  bindHome();
}

function bindHome() {
  $$("[data-phase]").forEach((b) => b.addEventListener("click", () => {
    const phase = PROGRAM.phases.find((p) => p.id === Number(b.dataset.phase));
    renderPhase(phase);
  }));
  $$('[data-nav="extras"]').forEach((b) => b.addEventListener("click", renderExtras));
  $$('[data-nav="library"]').forEach((b) => b.addEventListener("click", () => renderLibrary("all")));
  $$('[data-goal]').forEach((b) => b.addEventListener("click", () => renderGoal(b.dataset.goal)));
}

/* ================= PHASE / WORKOUT LIST ================= */
function renderPhase(phase) {
  view = { screen: "phase", phase: phase.id };
  const log = store.get();
  const cards = phase.workouts.map((w) => {
    const times = (log.workouts?.[w.id] || 0);
    return `
      <button class="card ${times ? "done-card" : ""}" data-wid="${w.id}">
        <span class="card-kicker">${w.exercises.length} exercises</span>
        <h3>${esc(w.title)}</h3>
        <p>${esc(w.cues)}</p>
        <div class="card-meta">
          <span class="pill">~45–60 min</span>
          ${times ? `<span class="pill">done ${times}×</span>` : ""}
        </div>
      </button>`;
  }).join("");

  app.innerHTML = `
    <div class="topbar">
      <button class="back-btn" data-back>${ICON.back} Back</button>
      <span class="spacer"></span>
      ${textSizeBtn()}
    </div>
    <div class="wrap">
      <div class="w-head">
        <span class="kicker">Phase ${phase.id} · ${phase.weeks}</span>
        <h1>${esc(phase.tag)}</h1>
        <p class="sub">${esc(phase.note)}</p>
      </div>
      <div class="grid">${cards}</div>
    </div>`;
  bindTextSize();
  $("[data-back]").addEventListener("click", () => { view = { screen: "home" }; renderHome(); window.scrollTo(0, 0); });
  $$("[data-wid]").forEach((b) => b.addEventListener("click", () => {
    const w = phase.workouts.find((x) => x.id === b.dataset.wid);
    renderWorkout(w, phase);
  }));
  window.scrollTo(0, 0);
}

/* ================= WORKOUT DETAIL ================= */
function renderWorkout(w, phase) {
  view = { screen: "workout", wid: w.id, phase: phase.id };
  const rows = w.exercises.map((ex, i) => `
    <div class="ex-row">
      <div class="ex-head">
        <span class="ex-badge">${i + 1}</span>
        <span class="ex-name">${esc(ex.name)}</span>
      </div>
      <div class="ex-dose">${esc(ex.dose)}</div>
      <p class="ex-cue"><b>Cue:</b> ${esc(ex.cue)}</p>
      <p class="ex-muscles">${esc(ex.muscles)}</p>
      ${vidThumb(ex)}
    </div>`).join("");

  app.innerHTML = `
    <div class="topbar">
      <button class="back-btn" data-back>${ICON.back} Back</button>
      <span class="spacer"></span>
      ${textSizeBtn()}
    </div>
    <div class="wrap">
      <div class="w-head">
        <span class="kicker">Phase ${phase.id} · ${phase.weeks}</span>
        <h1>${esc(w.title)}</h1>
      </div>
      <div class="w-cues">${esc(w.cues)}</div>
      ${rows}
      <button class="big-action" data-start>${ICON.play} START GUIDED WORKOUT</button>
      <p style="text-align:center;color:var(--muted);font-size:15px;margin-top:10px">Guided mode walks you exercise by exercise with rest timers.</p>
    </div>`;
  bindTextSize();
  $("[data-back]").addEventListener("click", () => renderPhase(PROGRAM.phases.find((p) => p.id === phase.id)));
  $$("[data-vid]").forEach((b) => b.addEventListener("click", () => openVid(b.dataset.vid)));
  $("[data-start]").addEventListener("click", () => startGuided(w));
  window.scrollTo(0, 0);
}

/* ================= GOAL DETAIL ================= */
function renderGoal(id){
  const g = GOALS.find(x => x.id === id);
  if (!g){ renderHome(); return; }
  const cur = (store.get().goalLvl || {})[id] || 0;
  const done = cur > g.levels.length;
  app.innerHTML = `
    <div class="topbar">
      <button class="back-btn" data-back>${ICON.back} Back</button>
      ${textSizeBtn()}
    </div>
    <div class="wrap">
      <span class="kicker">Goal · zero to hero</span>
      <h1 style="font-family:var(--font-display);font-size:clamp(40px,11vw,64px);line-height:.95;margin:6px 0 4px">${esc(g.name)}</h1>
      <p class="sub" style="color:var(--text-soft);font-size:18px">${esc(g.desc)}</p>
      <div class="note note-green" style="margin:16px 0 20px">
        <strong>How it works.</strong> ${esc(g.how)}
      </div>
      ${g.levels.map((l,i) => {
        const n = i + 1;
        const isDone = cur > n;
        const isCur = cur === n;
        return `
        <div class="ex-row goal-lvl ${isCur ? "lvl-cur" : ""}">
          <div class="ex-head">
            <span class="ex-badge extra-badge">${n}</span>
            <span class="ex-name">${esc(l.name)}</span>
            ${isDone || isCur ? `<span class="lvl-state ${isDone ? "done" : "cur"}">${isDone ? "Done ✓" : "You are here"}</span>` : ""}
          </div>
          <p class="ex-cue"><span class="ex-muscles">${esc(l.weeks)}</span></p>
          ${l.items.map((ex,j) => `
          <div class="goal-ex">
            <div class="ex-head">
              <span class="ex-badge">${n}.${j+1}</span>
              <span class="ex-name">${esc(ex.name)}</span>
            </div>
            <p class="ex-dose">${esc(ex.dose)}</p>
            ${ex.vid ? vidThumb(ex) : ""}
          </div>`).join("")}
          <p class="goal-up">${esc(l.up)}</p>
          ${isCur
            ? `<button class="done-btn" data-lvl="${n+1}">${n < g.levels.length ? `Level done — move up to level ${n+1}` : `${ICON.check} Mark goal reached`}</button>`
            : `<button class="ghost-btn" data-lvl="${n}">${isDone ? "Move back to this level" : "Start at this level"}</button>`}
        </div>`;
      }).join("")}
      ${done ? `<div class="note note-green"><strong>Goal reached.</strong> Do the last level once a week to keep what you built.</div>` : ""}
    </div>`;
  bindTextSize();
  $("[data-back]").addEventListener("click", () => { view = { screen: "home" }; renderHome(); window.scrollTo(0,0); });
  app.querySelectorAll("[data-lvl]").forEach(b => b.addEventListener("click", () => {
    const lv = store.get().goalLvl || {};
    lv[id] = Number(b.dataset.lvl);
    store.set({ goalLvl: lv });
    navigator.vibrate?.(40);
    renderGoal(id);
    window.scrollTo(0,0);
  }));
  window.scrollTo(0,0);
}

/* ================= GUIDED MODE ================= */
function startGuided(w) {
  guided = { workout: w, idx: 0, phase: "exercise", restLeft: 0, timer: null };
  document.body.style.overflow = "hidden";
  renderGuided();
}
function stopTimer() {
  if (guided?.timer) { clearInterval(guided.timer); guided.timer = null; }
}
function endGuided(completed) {
  stopTimer();
  document.body.style.overflow = "";
  if (completed) {
    const log = store.get();
    const wk = { ...(log.workouts || {}) };
    wk[guided.workout.id] = (wk[guided.workout.id] || 0) + 1;
    const done = new Set(log.done || []);
    done.add(todayISO());
    store.set({ workouts: wk, done: [...done] });
    renderCelebration();
    return;
  }
  const w = guided.workout;
  guided = null;
  const phase = PROGRAM.phases.find((p) => p.workouts.some((x) => x.id === w.id));
  renderWorkout(w, phase);
}
function renderGuided() {
  const { workout: w, idx, phase } = guided;
  const ex = w.exercises[idx];
  const total = w.exercises.length;

  if (phase === "rest") {
    const next = w.exercises[idx + 1];
    app.innerHTML = `
      <div class="guided">
        <div class="guided-inner">
          <p class="rest-label">Rest</p>
          <div class="rest-timer" id="rest-num">${guided.restLeft}</div>
          <div class="rest-controls">
            <button class="rest-chip" data-adj="-15">−15</button>
            <button class="rest-chip" data-adj="15">+15</button>
            <button class="rest-chip" data-skip>Skip</button>
          </div>
          ${next ? `<p class="rest-next">Next: <b>${esc(next.name)}</b> · ${esc(next.dose)}</p>` : `<p class="rest-next"><b>Last rest — almost done.</b></p>`}
        </div>
        <div class="g-footer"><div class="g-footer-in">
          <button class="done-btn rest-state" data-rest-done>I'm ready</button>
          <button class="ghost-btn" data-quit>End workout</button>
        </div></div>
      </div>`;
    const numEl = $("#rest-num");
    guided.timer = setInterval(() => {
      guided.restLeft--;
      if (guided.restLeft <= 0) { nextExercise(); return; }
      if (numEl) numEl.textContent = guided.restLeft;
    }, 1000);
    $$("[data-adj]").forEach((b) => b.addEventListener("click", () => {
      guided.restLeft = Math.max(5, guided.restLeft + Number(b.dataset.adj));
      if (numEl) numEl.textContent = guided.restLeft;
    }));
    $("[data-skip]").addEventListener("click", nextExercise);
    $("[data-rest-done]").addEventListener("click", nextExercise);
    $("[data-quit]").addEventListener("click", () => endGuided(false));
    return;
  }

  app.innerHTML = `
    <div class="guided">
      <div class="guided-inner">
        <p class="g-kicker">${esc(w.title)} · ${idx + 1} / ${total}</p>
        <h1 class="g-name">${esc(ex.name)}</h1>
        <p class="g-dose">${esc(ex.dose)}</p>
        <p class="g-cue"><b>Cue:</b> ${esc(ex.cue)}</p>
        <div class="g-media">
          <a href="${ytUrl(ex.vid)}" target="_blank" rel="noopener">
            <img src="${ytThumb(ex.vid)}" alt="" onerror="this.style.display='none'">
            <span class="play-tag">${ICON.play} WATCH FORM</span>
          </a>
        </div>
        <div class="g-progress">${w.exercises.map((_, i) => `<i class="${i <= idx ? "on" : ""}"></i>`).join("")}</div>
      </div>
      <div class="g-footer"><div class="g-footer-in">
        <button class="done-btn" data-done>Done — rest ${ex.rest}s</button>
        <div class="g-row">
          <button class="ghost-btn" data-prev ${idx === 0 ? "disabled style='opacity:.4'" : ""}>← Previous</button>
          <button class="ghost-btn" data-quit>End workout</button>
        </div>
      </div></div>
    </div>`;
  $("[data-done]").addEventListener("click", () => {
    navigator.vibrate?.(30);
    if (idx === w.exercises.length - 1) { endGuided(true); return; }
    guided.phase = "rest";
    guided.restLeft = ex.rest;
    renderGuided();
  });
  $("[data-prev]").addEventListener("click", () => {
    if (guided.idx > 0) { guided.idx--; guided.phase = "exercise"; renderGuided(); }
  });
  $("[data-quit]").addEventListener("click", () => endGuided(false));
}
function nextExercise() {
  stopTimer();
  guided.idx++;
  guided.phase = "exercise";
  if (guided.idx >= guided.workout.exercises.length) { endGuided(true); return; }
  navigator.vibrate?.([30, 60, 30]);
  renderGuided();
}

function renderCelebration() {
  const log = store.get();
  const streak = calcStreak(log);
  app.innerHTML = `
    <div class="wrap">
      <div class="celebrate">
        <div class="big">Workout<br>Complete</div>
        <p>Logged for today. Recovery is part of the program — eat, sleep, walk.</p>
        <div class="streak-flame">${ICON.flame} Streak <b>${streak}</b> day${streak === 1 ? "" : "s"}</div>
      </div>
      <button class="big-action" data-home>Back to home</button>
      <button class="big-action alt" data-cal>See my calendar</button>
    </div>`;
  guided = null;
  $("[data-home]").addEventListener("click", () => { view = { screen: "home" }; renderHome(); window.scrollTo(0, 0); });
  $("[data-cal]").addEventListener("click", renderCalendar);
  window.scrollTo(0, 0);
}

/* ================= EXTRAS ================= */
const EXTRAS = [
  { title: "Daily Hip Reset", time: "8 min", items: ["90/90 Hip Switches", "Frog Stretch Rocks", "Couch Stretch"] },
  { title: "Desk Body Rescue", time: "7 min", items: ["Open Book Rotations", "Doorway Chest Stretch", "Chin Tuck"] },
  { title: "Post-Workout Stretch", time: "10 min", items: ["Kneeling Hip Flexor Stretch", "Supine Hamstring Stretch (strap)", "Figure-4 Stretch", "Child's Pose"] },
  { title: "Shoulder Care", time: "6 min", items: ["Band Pull-Apart", "Wall Slides", "Sleeper Stretch"] },
];
function renderExtras() {
  const blocks = EXTRAS.map((b) => {
    const items = b.items.map((name) => {
      const ex = PROGRAM.library.find((x) => x.name === name);
      if (!ex) return "";
      return `
        <div class="ex-row">
          <div class="ex-head">
            <span class="ex-badge extra-badge">${ex.area.slice(0, 2).toUpperCase()}</span>
            <span class="ex-name">${esc(ex.name)}</span>
          </div>
          <div class="ex-dose">${esc(ex.dose)}</div>
          ${vidThumb(ex)}
        </div>`;
    }).join("");
    return `
      <div class="extra-block">
        <div class="phase-head"><h2>${esc(b.title)}</h2><span class="phase-tag">${b.time}</span></div>
        ${items}
      </div>`;
  }).join("");

  app.innerHTML = `
    <div class="topbar">
      <button class="back-btn" data-back>${ICON.back} Back</button>
      <span class="spacer"></span>
      ${textSizeBtn()}
    </div>
    <div class="wrap">
      <div class="w-head">
        <span class="kicker">Extras</span>
        <h1>Extra Work</h1>
        <p class="sub">Short guided blocks. Do one after a workout or on rest days.</p>
      </div>
      ${blocks}
      <button class="big-action alt" data-lib>Browse full library (100 videos)</button>
    </div>`;
  bindTextSize();
  $("[data-back]").addEventListener("click", () => { view = { screen: "home" }; renderHome(); window.scrollTo(0, 0); });
  $$("[data-vid]").forEach((b) => b.addEventListener("click", () => openVid(b.dataset.vid)));
  $("[data-lib]").addEventListener("click", () => renderLibrary("all"));
  window.scrollTo(0, 0);
}

/* ================= LIBRARY ================= */
const LIB_FILTERS = ["all", "stretch", "mobility", "Hips", "Shoulders", "Back", "Hamstrings", "Neck", "Ankles", "Wrists"];
function renderLibrary(filter) {
  const items = PROGRAM.library.filter((x) =>
    filter === "all" ? true : filter === "stretch" || filter === "mobility" ? x.cat === filter : x.area === filter
  );
  const chips = LIB_FILTERS.map((f) =>
    `<button class="lib-chip ${f === filter ? "on" : ""}" data-filter="${f}">${f === "all" ? "All" : f === "stretch" ? "Stretch" : f === "mobility" ? "Mobility" : f}</button>`
  ).join("");
  const rows = items.map((x) => `
    <button class="lib-item" data-vid="${x.vid}">
      <img src="${ytThumb(x.vid)}" alt="" loading="lazy" onerror="this.style.display='none'">
      <span>
        <span class="li-name">${esc(x.name)}</span>
        <span class="li-meta" style="display:block">${esc(x.area)} · ${esc(x.cat === "stretch" ? "Stretch" : "Mobility")} · ${esc(x.dose)}</span>
        <span class="li-src" style="display:block">${esc(x.src)}</span>
      </span>
    </button>`).join("");

  app.innerHTML = `
    <div class="topbar">
      <button class="back-btn" data-back>${ICON.back} Back</button>
      <span class="spacer"></span>
      ${textSizeBtn()}
    </div>
    <div class="wrap">
      <div class="w-head">
        <span class="kicker">Stretch & Mobility</span>
        <h1>Video Library</h1>
        <p class="sub">Every move demonstrated by doctors of physical therapy.</p>
      </div>
      <div class="lib-filters">${chips}</div>
      <p class="lib-count">${items.length} videos</p>
      ${rows}
    </div>`;
  bindTextSize();
  $("[data-back]").addEventListener("click", () => { view = { screen: "home" }; renderHome(); window.scrollTo(0, 0); });
  $$("[data-filter]").forEach((b) => b.addEventListener("click", () => renderLibrary(b.dataset.filter)));
  $$("[data-vid]").forEach((b) => b.addEventListener("click", () => openVid(b.dataset.vid)));
  window.scrollTo(0, 0);
}

/* ================= CALENDAR ================= */
let calCursor = new Date();
function renderCalendar() {
  const log = store.get();
  const done = new Set(log.done || []);
  const extra = new Set(log.extra || []);
  const streak = calcStreak(log);

  const y = calCursor.getFullYear(), m = calCursor.getMonth();
  const monthName = calCursor.toLocaleString("en", { month: "long" });
  const first = new Date(y, m, 1);
  const startDow = (first.getDay() + 6) % 7; // Monday start
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const today = todayISO();

  let cells = "";
  ["M", "T", "W", "T", "F", "S", "S"].forEach((d) => (cells += `<span class="cal-dow">${d}</span>`));
  for (let i = 0; i < startDow; i++) cells += `<span></span>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const isDone = done.has(iso), isExtra = extra.has(iso);
    const cls = isDone && isExtra ? "both" : isDone ? "hit" : isExtra ? "extra" : iso === today ? "today" : "";
    cells += `<div class="cal-cell ${cls}"><span class="day">${d}</span></div>`;
  }

  const thisMonthDone = [...done].filter((iso) => iso.startsWith(`${y}-${String(m + 1).padStart(2, "0")}`)).length;

  app.innerHTML = `
    <div class="wrap">
      <div class="w-head" style="padding-top:14px">
        <span class="kicker">Consistency</span>
        <h1>My Calendar</h1>
        <p class="sub">Every session you log lands here. Watch the streak grow.</p>
      </div>
      <div class="cal-summary">
        <div class="cal-stat"><b>${streak}</b><span>day streak</span></div>
        <div class="cal-stat"><b>${thisMonthDone}</b><span>this month</span></div>
        <div class="cal-stat"><b>${done.size}</b><span>total</span></div>
      </div>
      <div class="month-nav">
        <button data-prev aria-label="Previous month">‹</button>
        <h2>${monthName} ${y}</h2>
        <button data-next aria-label="Next month">›</button>
      </div>
      <div class="cal-grid">${cells}</div>
      <div class="cal-legend">
        <span class="l1"><i></i>Workout done</span>
        <span class="l2"><i></i>Extra / stretch</span>
      </div>
      <button class="big-action alt" data-extra-today style="margin-top:6px">Log a stretch session for today</button>
    </div>`;
  $("[data-prev]").addEventListener("click", () => { calCursor = new Date(y, m - 1, 1); renderCalendar(); });
  $("[data-next]").addEventListener("click", () => { calCursor = new Date(y, m + 1, 1); renderCalendar(); });
  $("[data-extra-today]").addEventListener("click", () => {
    const log2 = store.get();
    const ex = new Set(log2.extra || []);
    ex.add(todayISO());
    store.set({ extra: [...ex] });
    navigator.vibrate?.(30);
    renderCalendar();
  });
  window.scrollTo(0, 0);
}

/* ================= TEXT SIZE ================= */
function textSizeBtn() {
  const on = document.documentElement.classList.contains("big-text");
  return `<button class="textsize-btn" aria-pressed="${on}" data-textsize title="Bigger text">A${on ? "−" : "+"}</button>`;
}
function bindTextSize() {
  const b = $("[data-textsize]");
  if (!b) return;
  b.addEventListener("click", () => {
    const on = document.documentElement.classList.toggle("big-text");
    store.set({ bigText: on });
    b.setAttribute("aria-pressed", on);
    b.textContent = `A${on ? "−" : "+"}`;
  });
}

/* ================= TAB BAR ================= */
function renderTabbar() {
  const el = document.createElement("nav");
  el.className = "tabbar";
  el.innerHTML = `
    <div class="tabbar-in">
      <button class="tab" data-tab="home">${ICON.dumbbell}Train</button>
      <button class="tab" data-tab="goals">${ICON.target}Goals</button>
      <button class="tab" data-tab="calendar">${ICON.calendar}Calendar</button>
      <button class="tab" data-tab="library">${ICON.book}Library</button>
    </div>`;
  document.body.appendChild(el);
  $$(".tab", el).forEach((b) => b.addEventListener("click", () => {
    stopTimer(); guided = null; document.body.style.overflow = "";
    const t = b.dataset.tab;
    if (t === "home") { view = { screen: "home" }; renderHome(); }
    if (t === "goals") renderGoal(GOALS[0].id);
    if (t === "calendar") renderCalendar();
    if (t === "library") renderLibrary("all");
    window.scrollTo(0, 0);
  }));
}

/* ================= BOOT ================= */
const app = $("#app");
if (store.get().bigText) document.documentElement.classList.add("big-text");
renderTabbar();
renderHome();
