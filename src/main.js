
/* Full Body — workout companion (Phases 1 & 2)
   Data distilled from "The Ultimate Full Body Program" (M. Callaway).
   Videos = the official demo links embedded in the program's own charts PDF. */

/* Rest options straight from the program charts — nothing invented:
   Warm-Up & Optional: 30–60 sec · Main supersets: 1–2 min */
const REST = { wu: [30, 60], main: [60, 120], opt: [30, 60] };
const PROGRAM = {"1": {"label": "Phase 1", "weeks": "4–8 weeks", "workouts": [{"n": 1, "name": "Squat + Pull-Ups", "groups": [{"type": "wu", "label": "Warm-Up", "items": [{"id": "p1w1wu1", "name": "Copenhagen Plank + Weight Hold", "dose": "2–3 sets × 10–30 sec per side", "cue": "Hold the position, don't move", "vid": "https://youtube.com/shorts/S90IqTLqEIY"}, {"id": "p1w1wu2", "name": "Tall Kneeling Banded Pulses", "dose": "2–3 sets × 1–2 reps", "cue": "1 rep = 8–10 pulses up, 8–10 pulses down", "vid": "https://youtube.com/shorts/1ylO516wALA"}]}, {"type": "main", "label": "Superset 1", "items": [{"id": "p1w1a", "name": "Heel Elevated Tempo Squats", "dose": "2–4 sets × 4–8 reps", "cue": "Slow: 3 sec down, 3 sec up", "vid": "https://youtube.com/shorts/pSoCMxBDkeA", "badge": "1A"}, {"id": "p1w1b", "name": "Pull-Ups (or assisted)", "dose": "2–4 sets × 3–10 reps", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/9uSP-uZDlnc", "badge": "1B"}]}, {"type": "main", "label": "Superset 2", "items": [{"id": "p1w1c", "name": "Front Foot Elevated RDL / Reverse Lunge Combo", "dose": "2–4 sets × 8–10 per leg", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/8B5qkomQ1FM", "badge": "2A"}, {"id": "p1w1d", "name": "Push-Ups", "dose": "2–4 sets × 10–15 reps", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/ifF6nFutypg", "badge": "2B"}]}, {"type": "main", "label": "Superset 3", "items": [{"id": "p1w1e", "name": "Reverse Nordic Curls", "dose": "2–4 sets × 8–12 reps", "cue": "Slow on the way down: 3–5 seconds", "vid": "https://youtube.com/shorts/T17NYetZq4o", "alt": {"name": "Feet Elevated Band Leg Extensions", "dose": "2–4 sets × 10–12 reps", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/OCxVRCdQsh0"}, "badge": "3A"}, {"id": "p1w1f", "name": "Half Kneeling 1-Arm Bent-Over Rows", "dose": "2–4 sets × 10–12 per side", "cue": "Pause 1 sec at the top", "vid": "https://youtube.com/shorts/yr0Zh9l_OOI", "alt": {"name": "Inverted Rows", "dose": "2–4 sets × 10–12 reps", "cue": "Pause 1 sec at the top", "vid": "https://youtube.com/shorts/WfREbU0csnw"}, "badge": "3B"}]}, {"type": "opt", "label": "Optional (if you feel good)", "items": [{"id": "p1w1g", "name": "Single Leg Foot Elevated Glute Bridges + Pause", "dose": "2–4 sets × 10–12 per leg", "cue": "Pause 1 sec at the top", "vid": "https://youtube.com/shorts/eHcKm3bvjPc", "badge": "4A"}, {"id": "p1w1h", "name": "Hip Flexor Inhibited Sit-Ups", "dose": "2–4 sets × 10–20 reps", "cue": "Slow on the way down: 3–5 seconds", "vid": "https://youtube.com/shorts/F--1cxAk8E8", "badge": "4B"}]}]}, {"n": 2, "name": "Step-Up + Press", "groups": [{"type": "wu", "label": "Warm-Up", "items": [{"id": "p1w2wu1", "name": "Hollow Body + Weight Lowering", "dose": "2–3 sets × 8–12 reps", "cue": "Slow on the way down: 3–5 seconds", "vid": "https://youtube.com/shorts/WnPevi2l2Bg"}, {"id": "p1w2wu2", "name": "Band Resisted Hip Internal Rotations", "dose": "2–3 sets × 10–15 reps", "cue": "Pause 1–2 sec at the midpoint", "vid": "https://youtube.com/shorts/SbEdYzp4Pjw"}]}, {"type": "main", "label": "Superset 1", "items": [{"id": "p1w2a", "name": "Lateral Step-Up + Knee Drive", "dose": "2–4 sets × 8–12 per leg", "cue": "Pause 1 sec at the top", "vid": "https://youtube.com/shorts/uqLl3VauZA8", "badge": "1A"}, {"id": "p1w2b", "name": "Seated Overhead Presses", "dose": "2–4 sets × 10–12 reps", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/mAwRc2wNCNc", "alt": {"name": "Landmine Tall Kneeling Presses + Band", "dose": "2–4 sets × 10–12 reps", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtu.be/Y76k5CoYRoA"}, "badge": "1B"}]}, {"type": "main", "label": "Superset 2", "items": [{"id": "p1w2c", "name": "Eccentric Hamstring Slide-Outs", "dose": "2–4 sets × 6–10 reps", "cue": "Slow on the way down: 3–5 seconds", "vid": "https://youtube.com/shorts/vB9BQ6gN6Qk", "badge": "2A"}, {"id": "p1w2d", "name": "1-Arm Rows From Bear Crawl", "dose": "2–4 sets × 8–10 per side", "cue": "Pause 1 sec at the top", "vid": "https://youtube.com/shorts/amToLuQum1Y", "alt": {"name": "Body Supported Rows", "dose": "2–4 sets × 10–12 reps", "cue": "Pause 1 sec at the top", "vid": "https://youtube.com/shorts/4Eokmznp0kE"}, "badge": "2B"}]}, {"type": "main", "label": "Superset 3", "items": [{"id": "p1w2e", "name": "Front Foot Elevated Split Squats", "dose": "2–4 sets × 8–12 per leg", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/SqNh4FYiN7M", "badge": "3A"}, {"id": "p1w2f", "name": "Alternating Floor Presses", "dose": "2–4 sets × 8–10 per side", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/DKkiTpDKaPI", "alt": {"name": "Landmine Split Stance 1-Arm Presses", "dose": "2–4 sets × 8–10 per side", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtu.be/4hU98-5R9qg"}, "badge": "3B"}]}, {"type": "opt", "label": "Optional (if you feel good)", "items": [{"id": "p1w2g", "name": "Kickstand Glute Bridges + Pause", "dose": "2–4 sets × 10–15 per leg", "cue": "Pause 1 sec at the top", "vid": "https://youtube.com/shorts/VrSYcJckbCQ", "badge": "4A"}, {"id": "p1w2h", "name": "Bottoms-Up Kettlebell Screwdrivers", "dose": "2–4 sets × 1–3 per side", "cue": "1 rep = 3–5 slow rotations each way", "vid": "https://youtube.com/shorts/DJ0jUPEasSI", "badge": "4B"}]}]}, {"n": 3, "name": "Deadlift + Press", "groups": [{"type": "wu", "label": "Warm-Up", "items": [{"id": "p1w3wu1", "name": "Banded Hip Abductions at the Wall", "dose": "2–3 sets × 10–15 per side", "cue": "Pause 1 sec at the top", "vid": "https://youtube.com/shorts/3593JHBiBAk"}, {"id": "p1w3wu2", "name": "Side Plank + ISO Roller Press", "dose": "2–3 sets × 10–20 sec per side", "cue": "Hold the position, don't move", "vid": "https://youtube.com/shorts/ZWUJIdC8hGY"}]}, {"type": "main", "label": "Superset 1", "items": [{"id": "p1w3a", "name": "RDLs With Band Resistance", "dose": "2–4 sets × 8–10 reps", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/bzXdZlcqosU", "badge": "1A"}, {"id": "p1w3b", "name": "Negative Push-Ups", "dose": "2–4 sets × 6–10 reps", "cue": "Slow on the way down: 3–5 seconds", "vid": "https://youtube.com/shorts/wCIf4yBB5xI", "badge": "1B"}]}, {"type": "main", "label": "Superset 2", "items": [{"id": "p1w3c", "name": "Slider Reverse Lunges", "dose": "2–4 sets × 6–10 per leg", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/f1NkFjUc2HY", "badge": "2A"}, {"id": "p1w3d", "name": "Tripod Stance Bent-Over Rows", "dose": "2–4 sets × 8–10 per side", "cue": "Pause 1 sec at the top", "vid": "https://youtube.com/shorts/5-KjBM-hChc", "badge": "2B"}]}, {"type": "main", "label": "Superset 3", "items": [{"id": "p1w3e", "name": "Sway Squats With Pause", "dose": "2–4 sets × 8–10 per side", "cue": "Pause 1–2 sec at the midpoint", "vid": "https://youtube.com/shorts/oC_Pm5IGXWU", "badge": "3A"}, {"id": "p1w3f", "name": "Tall Kneeling 1-Arm Bottoms-Up Presses", "dose": "2–4 sets × 8–12 per side", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/D9fQEw6uYIc", "alt": {"name": "Landmine Tall Kneeling 1-Arm Presses", "dose": "2–4 sets × 8–12 per side", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtu.be/WCO2JvZ63wk"}, "badge": "3B"}]}, {"type": "opt", "label": "Optional (if you feel good)", "items": [{"id": "p1w3g", "name": "Full Range Kettlebell Psoas Marches", "dose": "2–4 sets × 10–15 per leg", "cue": "Pause 1 sec at the top", "vid": "https://youtube.com/shorts/sywpGZ1D2hg", "badge": "4A"}, {"id": "p1w3h", "name": "Tibialis Raises", "dose": "2–4 sets × 10–15 reps", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/UmvOG1kfuvE", "badge": "4B"}]}]}]}, "2": {"label": "Phase 2", "weeks": "4–8 weeks", "workouts": [{"n": 1, "name": "Lunges + Pull-Ups", "groups": [{"type": "wu", "label": "Warm-Up", "items": [{"id": "p2w1wu1", "name": "Copenhagen Plank + Overhead Presses", "dose": "2–3 sets × 6–10 per side", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/xpPjcX_2sJ0"}, {"id": "p2w1wu2", "name": "Negative 1.5 Single Leg Hip Thrusts", "dose": "2–3 sets × 6–10 per leg", "cue": "Slow on the way down: 3–5 seconds", "vid": "https://youtube.com/shorts/BztsiuMzuo0"}]}, {"type": "main", "label": "Superset 1", "items": [{"id": "p2w1a", "name": "Front Foot Elevated Reverse Lunges", "dose": "2–4 sets × 8–12 per leg", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/3Bf0ZFo7tiA", "badge": "1A"}, {"id": "p2w1b", "name": "Pull-Ups + Pause at the Top", "dose": "2–4 sets × 3–8 reps", "cue": "Pause 2–3 sec at the top", "vid": "https://youtube.com/shorts/-zWufRDyzoY", "badge": "1B"}]}, {"type": "main", "label": "Superset 2", "items": [{"id": "p2w1c", "name": "Constant Tension Staggered RDLs", "dose": "2–4 sets × 8–10 per leg", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/HNj6TmRoPeg", "badge": "2A"}, {"id": "p2w1d", "name": "Single Arm Floor Presses", "dose": "2–4 sets × 10–12 per side", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/F7-tw-X0N-c", "alt": {"name": "Single Arm Low Incline Presses", "dose": "2–4 sets × 10–12 per side", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/mS9ARIAmfTU"}, "badge": "2B"}]}, {"type": "main", "label": "Superset 3", "items": [{"id": "p2w1e", "name": "Heel Elevated Squats (faster tempo)", "dose": "2–4 sets × 12–15 reps", "cue": "Faster tempo: 1 sec down, 1 sec up", "vid": "https://youtube.com/shorts/cGcVrj1_GzI", "badge": "3A"}, {"id": "p2w1f", "name": "Tripod Stance Rows + Pause", "dose": "2–4 sets × 6–10 per side", "cue": "Pause 1–2 sec at the midpoint", "vid": "https://youtube.com/shorts/dLfNA8ZIejQ", "badge": "3B"}]}, {"type": "opt", "label": "Optional (if you feel good)", "items": [{"id": "p2w1g", "name": "Hip Flexor Sit-Ups + 1-Arm Weight Hold", "dose": "2–4 sets × 10–20 reps", "cue": "Very slow down, pause at the top", "vid": "https://youtube.com/shorts/Ayzr2vNLHX0", "badge": "4A"}, {"id": "p2w1h", "name": "Bent Knee Calf Raises (split squat hold)", "dose": "2–4 sets × 8–12 per leg", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/bZ9__y3nm_Q", "badge": "4B"}]}]}, {"n": 2, "name": "Squat + Push-Ups", "groups": [{"type": "wu", "label": "Warm-Up", "items": [{"id": "p2w2wu1", "name": "Dead Bugs + ISO Roller Press", "dose": "2–3 sets × 6–10 per side", "cue": "Slow on the way down: 3–5 seconds", "vid": "https://youtube.com/shorts/dc-WXfS7DCk"}, {"id": "p2w2wu2", "name": "Banded Multi-Directional Taps", "dose": "2–3 sets × 8–12 per leg", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/_jl-jvNyde4"}]}, {"type": "main", "label": "Superset 1", "items": [{"id": "p2w2a", "name": "Kickstand Squats", "dose": "2–4 sets × 10–12 per leg", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/52AeSWfXIBk", "badge": "1A"}, {"id": "p2w2b", "name": "Feet Elevated Push-Ups", "dose": "2–4 sets × 8–12 reps", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/NJtgLEBxUV0", "alt": {"name": "Negative Push-Ups + Knee Tucks", "dose": "2–4 sets × 6–10 reps", "cue": "Slow on the way down: 3–5 seconds", "vid": "https://youtube.com/shorts/hGR9210v-mk"}, "badge": "1B"}]}, {"type": "main", "label": "Superset 2", "items": [{"id": "p2w2c", "name": "Single Leg Hamstring Slide-Outs", "dose": "2–4 sets × 6–12 per leg", "cue": "Slow on the way down: 3–5 seconds", "vid": "https://youtube.com/shorts/uZ_Ie1ot3fc", "badge": "2A"}, {"id": "p2w2d", "name": "Half Kneeling 1-Arm Rows + Band", "dose": "2–4 sets × 10–12 per side", "cue": "Pause 1 sec at the top", "vid": "https://youtube.com/shorts/YdMxJwpmASU", "alt": {"name": "Inverted Rows", "dose": "2–4 sets × 12–15 reps", "cue": "Pause 1 sec at the top", "vid": "https://youtube.com/shorts/u1SSiLHaekk"}, "badge": "2B"}]}, {"type": "main", "label": "Superset 3", "items": [{"id": "p2w2e", "name": "Weighted Reverse Nordic Curls", "dose": "2–4 sets × 10–15 reps", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/hMHmkzv-WQs", "alt": {"name": "Negative 1.5 Band Leg Extensions", "dose": "2–4 sets × 10–12 reps", "cue": "Slow on the way down: 3–5 seconds", "vid": "https://youtube.com/shorts/1RN1Z5p3xBY"}, "badge": "3A"}, {"id": "p2w2f", "name": "Overhead Presses From V-Sit", "dose": "2–4 sets × 8–10 reps", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/CTnnHvIbLVA", "alt": {"name": "Landmine Seated 1-Arm Presses", "dose": "2–4 sets × 8–10 per side", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtu.be/omVPmYlxy-k"}, "badge": "3B"}]}, {"type": "opt", "label": "Optional (if you feel good)", "items": [{"id": "p2w2g", "name": "Prone Roller Roll-Outs", "dose": "2–4 sets × 10–15 reps", "cue": "Slow on the way down: 3–5 seconds", "vid": "https://youtube.com/shorts/rNxNZFZcHQo", "alt": {"name": "Body Saws", "dose": "2–4 sets × 10–15 reps", "cue": "Slow on the way down: 3–5 seconds", "vid": "https://youtube.com/shorts/TXWNYgc8nWo"}, "badge": "4A"}, {"id": "p2w2h", "name": "Single Leg Glute Bridges + Psoas March", "dose": "2–4 sets × 10–12 per leg", "cue": "Pause 1 sec at the top", "vid": "https://youtube.com/shorts/tFp1rvtcgh4", "badge": "4B"}]}]}, {"n": 3, "name": "Laterals + Deadlift", "groups": [{"type": "wu", "label": "Warm-Up", "items": [{"id": "p2w3wu1", "name": "Weighted Plank Push/Pulls", "dose": "2–3 sets × 8–12 per side", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/ld-hSyKdQnQ"}, {"id": "p2w3wu2", "name": "Seated Weighted Butterfly Lifts", "dose": "2–3 sets × 10–15 reps", "cue": "Slow on the way down: 3–5 seconds", "vid": "https://youtube.com/shorts/4Fiiw8lJcuU"}]}, {"type": "main", "label": "Superset 1", "items": [{"id": "p2w3a", "name": "Foot Elevated Slider Lateral Lunges", "dose": "2–4 sets × 10–15 per leg", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/rTAA50-qx_I", "badge": "1A"}, {"id": "p2w3b", "name": "Band Resisted Pull-Ups", "dose": "2–4 sets × 3–8 reps", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/nHCwMq9FvRY", "badge": "1B"}]}, {"type": "main", "label": "Superset 2", "items": [{"id": "p2w3c", "name": "RDLs With Pause", "dose": "2–4 sets × 6–10 reps", "cue": "Pause 1–2 sec at the midpoint", "vid": "https://youtube.com/shorts/mNHnXTsljEc", "badge": "2A"}, {"id": "p2w3d", "name": "Overhead Presses From Get-Up Position", "dose": "2–4 sets × 8–10 per side", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/y2Qlzv4sEqw", "badge": "2B"}]}, {"type": "main", "label": "Superset 3", "items": [{"id": "p2w3e", "name": "Negative Rear Foot Elevated Split Squats", "dose": "2–4 sets × 6–8 per leg", "cue": "Slow on the way down: 3–5 seconds", "vid": "https://youtube.com/shorts/JJsDz5RfcP4", "badge": "3A"}, {"id": "p2w3f", "name": "Bodyweight Skull-Crushers", "dose": "2–4 sets × 12–15 reps", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/HQ8iPszDetc", "alt": {"name": "Long Lever Push-Ups", "dose": "2–4 sets × 10–15 reps", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/pUjCzs2yOfo"}, "badge": "3B"}]}, {"type": "opt", "label": "Optional (if you feel good)", "items": [{"id": "p2w3g", "name": "Banded Psoas Marches From Plank", "dose": "2–4 sets × 8–12 per leg", "cue": "Pause 1 sec at the top", "vid": "https://youtube.com/shorts/7k1UuuzrTKI", "badge": "4A"}, {"id": "p2w3h", "name": "Half Kneeling Hamstring Pulses", "dose": "2–4 sets × 8–10 per side", "cue": "1–2 sec down, 1 sec up", "vid": "https://youtube.com/shorts/nxZKuYT8wH8", "badge": "4B"}]}]}]}};

/* ================= MOBILITY & STRETCHING — 50 + 50 EXPERT VIDEOS =================
   Two balanced video libraries of 50 shorts each, all made by certified
   experts (licensed physical therapists / doctors): Tone and Tighten
   (Dr. Jared Beckstrand, DPT), Squat University (Dr. Aaron Horschig, DPT),
   [P]rehab (DPTs), Bob & Brad (PTs), E3 Rehab Exercise Library (DPTs),
   Ask Doctor Jo (DPT) and Dr Levi Harrison (orthopedic surgeon, MD).
   No near-duplicate variants: one video per movement pattern, body regions
   covered evenly. Every ID verified against the channel's own YouTube feed.
   Data shape follows the free-exercise-db open schema. */
const TT = "Tone and Tighten · DPT", E3 = "E3 Rehab · DPTs", SU = "Squat University · DPT",
      PR = "[P]rehab · DPTs", BB = "Bob & Brad · PTs", DJ = "Ask Doctor Jo · DPT",
      DL = "Dr Levi Harrison · MD";
const EXTRA = {
  mobility: {
    title: "Mobility",
    tag: "M",
    kicker: "Extra · 50 expert shorts",
    blurb: "50 short videos by physical therapists and doctors, balanced across your whole body. Pick 2–3 before lifting, or on a rest day. Tap a video to play it right here.",
    noteTitle: "Who made these:",
    note: "Every video is by a licensed physical therapist or doctor (channels listed under each video). Maintenance only — it does not count toward your weekly streak.",
    groups: [
      { label: "Hips", items: [
        { name:"Loosen stiff hips", by:SU, vid:"https://youtube.com/shorts/yPvvMvOHal4" },
        { name:"90/90 Hip Transitions", by:E3, vid:"https://youtube.com/watch?v=Y-L0s5uSQ-E" },
        { name:"90/90 Active Hip Rotation", by:E3, vid:"https://youtube.com/watch?v=WLuYol-hCS8" },
        { name:"Supine Active Hip Rotation", by:E3, vid:"https://youtube.com/watch?v=SZ_lgpGyOwo" },
        { name:"Standing Hip Rotation", by:E3, vid:"https://youtube.com/watch?v=dGe_Z2CUNx4" },
        { name:"Seated Active Hip Rotation", by:E3, vid:"https://youtube.com/watch?v=bMIERPNApdc" },
        { name:"Lower Trunk Rotations", by:E3, vid:"https://youtube.com/watch?v=stv-BayAS7Y" },
        { name:"Quadruped Rock Back", by:E3, vid:"https://youtube.com/watch?v=Quw9DaEOoa8" },
      ]},
      { label: "Upper back (thoracic spine)", items: [
        { name:"Quadruped Thoracic Rotation", by:E3, vid:"https://youtube.com/watch?v=ADeGAWCDjhQ" },
        { name:"Plank Thoracic Rotation", by:E3, vid:"https://youtube.com/watch?v=al7H6WN67Ms" },
        { name:"Open Book", by:E3, vid:"https://youtube.com/watch?v=XmpMtdllbfQ" },
        { name:"Half Kneeling Thoracic Rotation", by:E3, vid:"https://youtube.com/watch?v=aBkWG5c3DdY" },
        { name:"Tall Kneeling Thoracic Rotation", by:E3, vid:"https://youtube.com/watch?v=d_xj79CdNr0" },
        { name:"Wide-Stance Thoracic Rotation", by:E3, vid:"https://youtube.com/watch?v=waviJzle6S0" },
        { name:"Squat Thoracic Rotation + Weights", by:E3, vid:"https://youtube.com/watch?v=8XuSiHuzabM" },
        { name:"Banded Staggered Rotation", by:E3, vid:"https://youtube.com/watch?v=7qR7yKkey0k" },
      ]},
      { label: "Ankles & feet", items: [
        { name:"3 ankle mobilizations", by:PR, vid:"https://youtube.com/shorts/qN7fnJ06OD4" },
        { name:"Fix stiff ankles", by:PR, vid:"https://youtube.com/shorts/Ee1IlUxoaOQ" },
        { name:"Wake up your feet", by:SU, vid:"https://youtube.com/shorts/i2rWNLAbuYM" },
        { name:"Foot mobility", by:BB, vid:"https://youtube.com/shorts/XzlJBcUqet4" },
        { name:"Plantar fascia exercises", by:DL, vid:"https://youtube.com/shorts/59lk4D3K9xA" },
        { name:"Knee-to-Wall (standing)", by:E3, vid:"https://youtube.com/watch?v=KmiPXKmoUbs" },
        { name:"Knee-to-Wall (half kneeling)", by:E3, vid:"https://youtube.com/watch?v=Y2bimE51myU" },
        { name:"Knee-to-Wall 3 Way", by:E3, vid:"https://youtube.com/watch?v=Fp_Dpc4NbYc" },
      ]},
      { label: "Shoulders", items: [
        { name:"Release shoulder tension", by:SU, vid:"https://youtube.com/shorts/s9j3pDSFgsQ" },
        { name:"Shoulder stability", by:SU, vid:"https://youtube.com/shorts/IKr9XrK8_6A" },
        { name:"Shoulder mobility", by:PR, vid:"https://youtube.com/shorts/Op5Yq3nGctg" },
        { name:"Shoulder range of motion", by:BB, vid:"https://youtube.com/shorts/0bOI2yXgwSc" },
        { name:"Supine Shoulder Rotation", by:E3, vid:"https://youtube.com/watch?v=8ChEpZXJUpQ" },
        { name:"Shoulder Extension, Crab Position", by:E3, vid:"https://youtube.com/watch?v=LOo5YamP4n0" },
        { name:"Shoulder Extension, Reverse Plank", by:E3, vid:"https://youtube.com/watch?v=dymJ-pJC1JQ" },
      ]},
      { label: "Neck", items: [
        { name:"Neck mobility", by:SU, vid:"https://youtube.com/shorts/lGVFwzS3lhY" },
        { name:"Neck Rotation", by:E3, vid:"https://youtube.com/watch?v=srh-tBs5L68" },
        { name:"Neck Rotation + Chin Tuck", by:E3, vid:"https://youtube.com/watch?v=7INWDazEnqI" },
        { name:"Towel Neck Rotation (SNAGs)", by:E3, vid:"https://youtube.com/watch?v=FhHPyhJo-I0" },
        { name:"Neck Rotation on Peanut (lying)", by:E3, vid:"https://youtube.com/watch?v=Hhbxw_MS-q8" },
      ]},
      { label: "Lower back & spine", items: [
        { name:"3 spine mobility moves", by:TT, vid:"https://youtube.com/shorts/JKFT0wX62xk" },
        { name:"Unlock your lower back", by:TT, vid:"https://youtube.com/shorts/uWoq1gFcoxA" },
        { name:"5 best mobility moves", by:TT, vid:"https://youtube.com/shorts/P3gx_CUR0MI" },
        { name:"Seated Single Knee to Chest", by:E3, vid:"https://youtube.com/watch?v=MwFslmc6k0U" },
        { name:"Bridge + Pelvic Tilt", by:E3, vid:"https://youtube.com/watch?v=aCHMW0cbs8s" },
      ]},
      { label: "Knees, legs & balance", items: [
        { name:"Knee mobility", by:BB, vid:"https://youtube.com/shorts/kubjejTINc8" },
        { name:"Knee extension drill", by:BB, vid:"https://youtube.com/shorts/DdOOTnpeCWo" },
        { name:"Hamstrings + knee mobility", by:BB, vid:"https://youtube.com/shorts/ivbQ78St6WY" },
        { name:"Sciatic Nerve Glide", by:DJ, vid:"https://youtube.com/watch?v=XP1yzpFR6ho" },
        { name:"Standing Assisted Hip Flexion", by:E3, vid:"https://youtube.com/watch?v=I6l3oOE-zrk" },
        { name:"Supine Assisted Hip Flexion", by:E3, vid:"https://youtube.com/watch?v=kz_f__ytYck" },
        { name:"Balance drill", by:BB, vid:"https://youtube.com/shorts/6-cn5PRBlB8" },
      ]},
      { label: "Wrists & elbows", items: [
        { name:"Wrist Extension Mobilization", by:E3, vid:"https://youtube.com/watch?v=0-DMeFInf94" },
        { name:"Elbow relief tips", by:DL, vid:"https://youtube.com/shorts/-hpohyY03ig" },
      ]},
    ]
  },
  stretching: {
    title: "Stretching",
    tag: "S",
    kicker: "Extra · 50 expert shorts",
    blurb: "50 short videos by physical therapists and doctors, balanced across your whole body. Pick 2–3 after lifting, while you're still warm. Tap a video to play it right here.",
    noteTitle: "Who made these:",
    note: "Every video is by a licensed physical therapist or doctor (channels listed under each video). Maintenance only — it does not count toward your weekly streak.",
    groups: [
      { label: "Full-body routines", items: [
        { name:"Total body — for stiff people", by:TT, vid:"https://youtube.com/shorts/7LWsGlXO22E" },
        { name:"Morning routine", by:TT, vid:"https://youtube.com/shorts/vNdH8gO2vyU" },
        { name:"Night routine (sleep better)", by:TT, vid:"https://youtube.com/shorts/lsfinTA4Mqo" },
        { name:"Back + hips daily routine", by:TT, vid:"https://youtube.com/shorts/e2SrsUOA5QE" },
        { name:"6-minute total body", by:TT, vid:"https://youtube.com/shorts/VeYUWDeBVu8" },
        { name:"Upper body routine", by:TT, vid:"https://youtube.com/shorts/exJm0oSompI" },
        { name:"Inchworm", by:E3, vid:"https://youtube.com/watch?v=a38ewEsSqGY" },
      ]},
      { label: "Neck & traps", items: [
        { name:"Upper Trap Stretch", by:E3, vid:"https://youtube.com/watch?v=EjkFVidgy7o" },
        { name:"Upper Trap Stretch + Rotation", by:E3, vid:"https://youtube.com/watch?v=RY5AP2kC_WQ" },
        { name:"Neck Sidebend", by:E3, vid:"https://youtube.com/watch?v=QEpI9ALzmug" },
        { name:"Neck Sidebend + Chin Tuck", by:E3, vid:"https://youtube.com/watch?v=VKAeQTu_7z8" },
        { name:"Levator Scapulae Stretch", by:E3, vid:"https://youtube.com/watch?v=cCBnQJqYaC8" },
      ]},
      { label: "Shoulders, chest & lats", items: [
        { name:"Sleeper Stretch", by:E3, vid:"https://youtube.com/watch?v=shoHVYt8sbc" },
        { name:"Sleeper Stretch + Weight", by:E3, vid:"https://youtube.com/watch?v=y82iRscEABc" },
        { name:"3 chest stretches", by:DJ, vid:"https://youtube.com/watch?v=NePr1XKRTLU" },
        { name:"Pec stretch (the right way)", by:BB, vid:"https://youtube.com/watch?v=R56hIMywdu0" },
        { name:"Lat Stretch (lying down)", by:E3, vid:"https://youtube.com/watch?v=SWGPzc6u9CI" },
        { name:"Lat Stretch (standing)", by:E3, vid:"https://youtube.com/watch?v=wCOtUUqmLQc" },
      ]},
      { label: "Wrists & forearms", items: [
        { name:"Wrist Extensor Stretch", by:E3, vid:"https://youtube.com/watch?v=m_wu-nqggZI" },
        { name:"Wrist Flexor Stretch", by:E3, vid:"https://youtube.com/watch?v=2o5olvD18iI" },
        { name:"Top 3 wrist stretches", by:DJ, vid:"https://youtube.com/watch?v=hicrHdwTL9A" },
      ]},
      { label: "Upper & lower back", items: [
        { name:"Seated Spinal Flexion + Ball", by:E3, vid:"https://youtube.com/watch?v=Dj1QWmZj1Sc" },
        { name:"Sit and Reach", by:E3, vid:"https://youtube.com/watch?v=CzWhgLBEqXE" },
        { name:"Child's Pose + Sidebend", by:E3, vid:"https://youtube.com/watch?v=2FMOcD_jY5A" },
        { name:"Child's Pose Sidebend + Rotation", by:E3, vid:"https://youtube.com/watch?v=kKqu0SZkjVA" },
        { name:"Double Knee to Chest", by:DJ, vid:"https://youtube.com/watch?v=5R7eWaNWO3U" },
      ]},
      { label: "Hip flexors (front of hip)", items: [
        { name:"3-way hip flexor stretch", by:DJ, vid:"https://youtube.com/watch?v=IQ-h2WuJhXM" },
        { name:"Half Kneeling Hip Flexor Stretch", by:E3, vid:"https://youtube.com/watch?v=vIDzsqJiAIo" },
        { name:"Half Kneeling + Sidebend", by:E3, vid:"https://youtube.com/watch?v=Tfjnw7NO5Pc" },
        { name:"Half Kneeling Sidebend + Rotation", by:E3, vid:"https://youtube.com/watch?v=CkeaVh1sOjI" },
        { name:"Dynamic Half Kneeling", by:E3, vid:"https://youtube.com/watch?v=_HrlhENbT0w" },
        { name:"Dynamic Half Kneeling, Extension", by:E3, vid:"https://youtube.com/watch?v=NvL0Q7FqhoY" },
      ]},
      { label: "Glutes & piriformis", items: [
        { name:"Figure 4 Stretch", by:DJ, vid:"https://youtube.com/watch?v=-g0nuyTHMrI" },
        { name:"Knee-to-Opposite-Shoulder", by:DJ, vid:"https://youtube.com/watch?v=ntUXh7qiyr0" },
        { name:"Pigeon Stretch", by:DJ, vid:"https://youtube.com/watch?v=op-eDU9eNqM" },
      ]},
      { label: "Hamstrings (back of thigh)", items: [
        { name:"Hamstring stretch", by:TT, vid:"https://youtube.com/shorts/01kXO_0cxxo" },
        { name:"Release tight hamstrings", by:BB, vid:"https://youtube.com/watch?v=L-mi7CxCSYs" },
        { name:"Hamstring Stretch + Strap (lying)", by:DJ, vid:"https://youtube.com/watch?v=Il1L75v6gq0" },
        { name:"Hamstring Stretch (sitting)", by:DJ, vid:"https://youtube.com/watch?v=wr_8aak4Wbc" },
      ]},
      { label: "Quads (front of thigh)", items: [
        { name:"Quad Stretch (lying on stomach)", by:DJ, vid:"https://youtube.com/watch?v=W98_kVhZ_sM" },
        { name:"Quad Stretch (kneeling)", by:DJ, vid:"https://youtube.com/watch?v=U7AOY3obRv4" },
        { name:"Quad Stretch (lying on side)", by:DJ, vid:"https://youtube.com/watch?v=uRRwljV-Nlk" },
      ]},
      { label: "Outer thigh (IT band)", items: [
        { name:"IT Band Stretch (standing)", by:DJ, vid:"https://youtube.com/watch?v=wzDoSQ8-GWY" },
        { name:"IT Band Stretch + Strap (lying)", by:DJ, vid:"https://youtube.com/watch?v=lsvCMffkmKM" },
      ]},
      { label: "Inner thighs", items: [
        { name:"Adductor Rock Back", by:E3, vid:"https://youtube.com/watch?v=1sSnSh-yKJU" },
        { name:"Adductor Rock Back Stretch", by:E3, vid:"https://youtube.com/watch?v=EfoutrDC5tY" },
      ]},
      { label: "Calves & ankles", items: [
        { name:"Calf Stretch (knee straight)", by:E3, vid:"https://youtube.com/watch?v=yZCfQ6YbAvA" },
        { name:"Calf Stretch (knee bent)", by:E3, vid:"https://youtube.com/watch?v=0dKsDOnCcy4" },
        { name:"Runner's Stretch", by:E3, vid:"https://youtube.com/watch?v=KxUSHwgbiMA" },
        { name:"Calf Stretch + Strap (sitting)", by:DJ, vid:"https://youtube.com/watch?v=6ifswsHkwlA" },
      ]},
    ]
  }
};

/* ---------- state ---------- */
const LS_KEY = "fullbody-scheda-v2";
const store = {
  get() { try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch { return {}; } },
  set(patch) { localStorage.setItem(LS_KEY, JSON.stringify({ ...this.get(), ...patch })); },
};
let view = { screen: "home", phase: store.get().phase || 1 };
let guided = null;
let wakeLock = null;

const app = document.getElementById("app");
const $ = (sel) => app.querySelector(sel);
function esc(s){ const d=document.createElement("div"); d.textContent=s; return d.innerHTML; }

function resolveEx(ex, swaps){
  if (ex.alt && swaps[ex.id]) return { ...ex, name: ex.alt.name, dose: ex.alt.dose, cue: ex.alt.cue, vid: ex.alt.vid, swapped: true };
  return { ...ex, swapped: false };
}

const ICON = {
  back: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3L5 8l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chev: '<svg class="chev" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7 4l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12.5l5.5 5.5L20 6.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  swap: '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 5h9M11 2l3 3-3 3M14 11H5M5 8l-3 3 3 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  timer: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="9" r="5.5" stroke="currentColor" stroke-width="1.6"/><path d="M8 6.5V9l1.8 1.2M6 2h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  play: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5 3.5v9l7.5-4.5L5 3.5z" fill="currentColor"/></svg>',
  flame: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1c0 2.6-3.5 4.1-3.5 7.5a3.5 3.5 0 007 0c0-1.7-.9-2.9-1.7-3.9-.2 1-.9 1.7-1.8 2C8.3 4.6 9 2.4 8 1z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
};


function ytId(url){
  const m = url.match(/(?:youtu\.be\/|shorts\/|watch\?v=)([\w-]+)/);
  return m ? m[1] : null;
}

/* Inline form video, MuscleWiki-style: thumb -> tap -> plays in place. */
function vidThumb(ex, compact=false){
  const id = ytId(ex.vid);
  if(!id) return "";
  return `<button class="vid-thumb ${compact?'compact':''}" data-play="${id}" aria-label="Play form video: ${esc(ex.name)}">
    <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy">
    <span class="play-badge" aria-hidden="true">${ICON.play}</span>
  </button>`;
}

function hydrateVideo(btn){
  const id = btn.dataset.play;
  const iframe = document.createElement("iframe");
  iframe.className = "vid-frame" + (btn.classList.contains("compact") ? " compact" : "");
  iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  iframe.title = "Form video";
  iframe.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture";
  iframe.allowFullscreen = true;
  btn.replaceWith(iframe);
}

function vidBtn(url, extra=""){
  return `<a class="vid-btn ${extra}" href="${url}" target="_blank" rel="noopener noreferrer">${ICON.play} Watch form</a>`;
}

/* ---------- text size (low vision) ---------- */
function applyTextSize(){
  document.documentElement.classList.toggle("big-text", !!store.get().bigText);
}
function textSizeBtn(){
  const on = !!store.get().bigText;
  return `<button class="textsize-btn" data-textsize aria-pressed="${on}" aria-label="Toggle bigger text"><span class="ts-a">A</span><span class="ts-plus">A+</span></button>`;
}
function bindTextSize(){
  app.querySelectorAll("[data-textsize]").forEach(b => b.addEventListener("click", () => {
    store.set({ bigText: !store.get().bigText });
    applyTextSize();
    app.querySelectorAll("[data-textsize]").forEach(x => x.setAttribute("aria-pressed", String(!!store.get().bigText)));
  }));
}


/* ================= CALENDAR (GitHub-style) ================= */
function dayKey(d){
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function getDoneMap(){ return store.get().done || {}; }

/* ================= HABIT (consistency) ================= */
/* Science: plan days ONCE (implementation intention), rotate workouts automatically
   (no decision fatigue), weekly streak = loss aversion, reward shown the second
   you finish (immediate reward), "never miss twice" instead of guilt. */
const DAY_NAMES = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const DAY_NAMES_FULL = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

function getDays(){
  const d = store.get().days;
  return Array.isArray(d) && d.length ? d : [0,2,4];   // program default: Mon/Wed/Fri
}
function weekCount(offset){
  const done = getDoneMap();
  const t = new Date();
  const monday = new Date(t); monday.setDate(t.getDate() - ((t.getDay()+6)%7) - offset*7);
  let n = 0;
  for (let i=0;i<7;i++){ const d = new Date(monday); d.setDate(monday.getDate()+i); n += done[dayKey(d)]||0; }
  return n;
}
function computeStreak(){
  let s = 0, off = weekCount(0) >= 3 ? 0 : 1;
  while (weekCount(off) >= 3 && off < 60){ s++; off++; }
  return s;
}
function nextWorkoutNum(){
  const last = store.get().lastWorkout ?? (store.get().totalWorkouts || 0);
  return last % 3 + 1;
}
/* sign a session done outside the app */
function signRow(){
  const doneToday = (getDoneMap()[dayKey(new Date())]||0) > 0;
  if (doneToday) return "";
  return `<div class="sign-row">
    <button class="sign-btn" data-sign-open>Trained without the app? Sign it</button>
  </div>`;
}
function bindSign(){
  const open = app.querySelector("[data-sign-open]");
  if (!open) return;
  open.addEventListener("click", () => {
    app.querySelector(".sign-row").innerHTML = `
      <div class="sign-panel">
        <span class="sign-q">Which workout did you do?</span>
        <div class="sign-opts">${[1,2,3].map(n => `<button data-sign="${n}" aria-label="Sign workout ${n}">${n}</button>`).join("")}</div>
      </div>`;
    app.querySelectorAll("[data-sign]").forEach(b => b.addEventListener("click", () => {
      const done = getDoneMap();
      done[dayKey(new Date())] = (done[dayKey(new Date())] || 0) + 1;
      store.set({ done, lastWorkout: Number(b.dataset.sign) });
      renderHome();
    }));
  });
}
function renderTodayBar(){
  const days = getDays();
  const done = getDoneMap();
  const t = new Date();
  const todayIdx = (t.getDay()+6)%7;
  const doneToday = (done[dayKey(t)]||0) > 0;
  const next = nextWorkoutNum();
  let nextName = null;
  for (let k=1;k<=7;k++){
    const i = (todayIdx+k)%7;
    if (days.includes(i)){ nextName = DAY_NAMES_FULL[i]; break; }
  }
  const y = new Date(t); y.setDate(t.getDate()-1);
  const missedYesterday = days.includes((todayIdx+6)%7) && !(done[dayKey(y)]||0);
  let html, go = false;
  if (doneToday){
    html = `Done today ✓${nextName ? ` — next: <b>${nextName}</b>` : ""}`;
  } else if (days.includes(todayIdx)){
    go = true;
    html = `${missedYesterday ? "Missed yesterday — never miss twice.<br>" : ""}Today: <b>Workout ${next}</b>`;
  } else {
    html = `Rest day${nextName ? ` — next: <b>${nextName}</b> · Workout ${next}` : ""}`;
  }
  return `<div class="today-bar ${go ? "tb-go" : ""}" role="status">${html}</div>`;
}
function levelColor(count){
  if (count <= 0) return "var(--surface-2)";
  if (count === 1) return "#2f6d3d";
  if (count === 2) return "#4f9a52";
  return "#8ed176";
}
function renderCalendar(){
  const done = getDoneMap();
  const today = new Date();
  // current week (Mon..Sun)
  const dow = (today.getDay() + 6) % 7;           // 0 = Monday
  const monday = new Date(today); monday.setDate(today.getDate() - dow);
  const dayNames = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const weekCells = dayNames.map((name, i) => {
    const d = new Date(monday); d.setDate(monday.getDate() + i);
    const k = dayKey(d);
    const c = done[k] || 0;
    const isToday = k === dayKey(today);
    return `<div class="week-cell ${c>0?`hit lv${Math.min(c,3)}`:""} ${isToday?"today":""}"
      style="background:${c>0?levelColor(c):"var(--surface-2)"}"
      role="img" aria-label="${name} ${d.getDate()}: ${c} workout${c===1?"":"s"}">
      <span class="wc-day">${name}</span>
      <span class="wc-check">${c>0?"✓":""}</span>
    </div>`;
  }).join("");
  const thisWeekCount = (() => {
    let n = 0;
    for (let i = 0; i < 7; i++){
      const d = new Date(monday); d.setDate(monday.getDate() + i);
      if (done[dayKey(d)]) n++;
    }
    return n;
  })();
  // history grid: 12 weeks x 7 days (GitHub style)
  const cols = [];
  for (let w = 11; w >= 0; w--){
    const start = new Date(monday); start.setDate(monday.getDate() - w*7);
    for (let i = 0; i < 7; i++){
      const d = new Date(start); d.setDate(start.getDate() + i);
      const c = done[dayKey(d)] || 0;
      const future = d > today;
      cols.push(`<span class="hg-cell" style="background:${future?"transparent":levelColor(c)}" title="${d.toDateString()}: ${c} workout${c===1?"":"s"}"></span>`);
    }
  }
  const streak = computeStreak();
  const streakHtml = `<div class="streak-line">${ICON.flame} ${streak > 0
    ? `${streak} week${streak===1?"":"s"} in a row`
    : (thisWeekCount > 0 ? `${3-thisWeekCount} more this week to start your streak` : "3 sessions this week to start your streak")}</div>`;
  return `
    <div class="cal-section" aria-label="Workout calendar">
      <div class="cal-head">
        <span class="section-label" style="margin:0"><span class="sl-text">This week</span></span>
        <span class="cal-count">${thisWeekCount} of 3 sessions</span>
      </div>
      <div class="week-row">${weekCells}</div>
      <div class="hg-grid" aria-hidden="true">${cols.join("")}</div>
      <div class="hg-legend"><span>Less</span><span class="lg" style="background:var(--surface-2)"></span><span class="lg" style="background:#2f6d3d"></span><span class="lg" style="background:#4f9a52"></span><span class="lg" style="background:#8ed176"></span><span>More</span></div>
      ${streakHtml}
    </div>`;
}

/* ================= HOME ================= */
function renderHome(){
  const phase = view.phase;
  const data = PROGRAM[phase];
  const nextN = nextWorkoutNum();
  const daysSel = getDays();
  app.innerHTML = `
    <div class="wrap">
      <div class="hero">
        <div class="hero-row">
          <span class="kicker">The Ultimate Full Body</span>
          ${textSizeBtn()}
        </div>
        <h1 class="big-title">Your<br>Program</h1>
        <p class="sub">Pick today's workout. Then just lift.</p>
      </div>
      <div class="phase-switch" role="group" aria-label="Choose phase">
        ${[1,2].map(p => `<button aria-pressed="${p===phase}" data-phase="${p}">Phase ${p}</button>`).join("")}
      </div>
      ${renderTodayBar()}
      ${signRow()}
      <div class="workout-list">
        ${data.workouts.map(w => `
          <button class="workout-card" data-go="workout" data-n="${w.n}">
            <span class="workout-num">${w.n}</span>
            <span class="workout-meta">
              <span class="workout-name">${esc(w.name)}</span><br>
              <span class="workout-sub">${countExercises(w)} exercises · ${data.weeks}</span>
            </span>
            ${w.n === nextN ? '<span class="next-tag">Next up</span>' : ""}
            ${ICON.chev}
          </button>`).join("")}
      </div>
      <div class="section-label"><span class="sl-text">Extras</span> <small>expert video libraries</small></div>
      <div class="workout-list">
        <button class="workout-card extra-card" data-go="extra" data-kind="mobility">
          <span class="workout-num extra-num">M</span>
          <span class="workout-meta">
            <span class="workout-name">Mobility</span><br>
            <span class="workout-sub">50 expert shorts · before lifting or on rest days</span>
          </span>
          ${ICON.chev}
        </button>
        <button class="workout-card extra-card" data-go="extra" data-kind="stretching">
          <span class="workout-num extra-num">S</span>
          <span class="workout-meta">
            <span class="workout-name">Stretching</span><br>
            <span class="workout-sub">50 expert shorts · after lifting</span>
          </span>
          ${ICON.chev}
        </button>
      </div>
      <div class="section-label"><span class="sl-text">Goals</span> <small>zero to hero · pick one skill</small></div>
      <div class="workout-list">
        ${GOALS.map(g => {
          const lvl = (store.get().goalLvl || {})[g.id] || 0;
          const done = lvl > g.levels.length;
          return `
        <button class="workout-card extra-card" data-go="goal" data-goal="${g.id}">
          <span class="workout-num extra-num">${g.tag}</span>
          <span class="workout-meta">
            <span class="workout-name">${esc(g.name)}</span><br>
            <span class="workout-sub">${done ? "Goal reached ✓" : lvl > 0 ? `Level ${lvl} of ${g.levels.length}` : `${g.levels.length} levels · start from zero`}</span>
          </span>
          ${ICON.chev}
        </button>`; }).join("")}
      </div>
      ${renderCalendar()}
      <div class="days-row" role="group" aria-label="Your training days — pick 3">
        <span class="days-label">Your days:</span>
        ${DAY_NAMES.map((n,i) => `<button class="chip ${daysSel.includes(i)?"on":""}" data-day="${i}" aria-pressed="${daysSel.includes(i)}">${n}</button>`).join("")}
      </div>
      <div class="note">
        <strong>When:</strong> 3 workouts a week, with at least 1 rest day in between. Example: Monday, Wednesday, Friday.
      </div>
      <p class="gear"><b>You need:</b> dumbbells or kettlebells, bands, towels or sliders, a bench or step, a pull-up bar.</p>
    </div>`;
  bindTextSize();
  bindSign();
  app.querySelectorAll("[data-phase]").forEach(b =>
    b.addEventListener("click", () => { view.phase = Number(b.dataset.phase); store.set({ phase: view.phase }); renderHome(); }));
  app.querySelectorAll("[data-day]").forEach(b => b.addEventListener("click", () => {
    let days = [...getDays()];
    const i = Number(b.dataset.day);
    if (days.includes(i)){
      if (days.length > 1) days = days.filter(d => d !== i);
    } else {
      days.push(i);
      if (days.length > 3) days.shift();   // program = 3 days/week; oldest drops
    }
    store.set({ days });
    renderHome();
  }));
  app.querySelectorAll('[data-go="workout"]').forEach(b =>
    b.addEventListener("click", () => { view = { screen:"workout", phase, n: Number(b.dataset.n) }; renderWorkout(); window.scrollTo(0,0); }));
  app.querySelectorAll('[data-go="extra"]').forEach(b =>
    b.addEventListener("click", () => { view = { screen:"extra", phase, kind: b.dataset.kind }; renderExtra(b.dataset.kind); window.scrollTo(0,0); }));
  app.querySelectorAll('[data-go="goal"]').forEach(b =>
    b.addEventListener("click", () => { view = { screen:"goal", phase, goal: b.dataset.goal }; renderGoal(b.dataset.goal); window.scrollTo(0,0); }));
}

function countExercises(w){ return w.groups.reduce((a,g)=>a+g.items.length,0); }
function getWorkout(){ return PROGRAM[view.phase].workouts.find(w=>w.n===view.n); }

/* ================= WORKOUT DETAIL ================= */
function renderWorkout(){
  const w = getWorkout();
  const swaps = store.get().swaps || {};
  const typeSub = { wu: "easy — don't tire yourself out", main: "alternate A and B", opt: "skip if you're cooked" };
  const restLabel = { wu: "Rest: 30–60 sec between sets", main: "Rest: 1–2 min between supersets", opt: "Rest: 30–60 sec between sets" };

  app.innerHTML = `
    <div class="topbar">
      <button class="back-btn" data-back>${ICON.back} Back</button>
      ${textSizeBtn()}
    </div>
    <div class="wrap">
      <span class="kicker">${PROGRAM[view.phase].label} · Workout ${w.n}</span>
      <h1 style="font-size:clamp(40px,11vw,64px);margin:6px 0 4px">${esc(w.name)}</h1>
      <p class="sub">Before the main lifts, do 1–2 lighter warm-up sets of the same movement.</p>
      ${w.groups.map(g => `
        <div class="section-label"><span class="sl-text">${esc(g.label)}</span> <small>${typeSub[g.type]}</small></div>
        ${g.items.map(raw => {
          const ex = resolveEx(raw, swaps);
          return `
          <div class="ex-row ${raw.badge ? (raw.badge.endsWith("A") ? "sup-a" : "sup-b") : ""}">
            <div class="ex-head">
              ${raw.badge ? `<span class="ex-badge">${raw.badge}</span>` : `<span class="ex-badge wu">WU</span>`}
              <span class="ex-name">${esc(ex.name)}</span>
            </div>
            <div class="ex-dose">${esc(ex.dose)}</div>
            <p class="ex-cue">${esc(ex.cue)}</p>
            ${vidThumb(ex)}
            <div class="ex-actions">
              ${raw.alt ? `<button class="swap-btn" data-swap="${raw.id}">${ICON.swap} ${ex.swapped ? "Back to original" : "Swap exercise"}</button>` : ""}
            </div>
          </div>`;
        }).join("")}
        <p class="pair-rest">${ICON.timer} ${restLabel[g.type]}</p>
      `).join("")}
    </div>
    <div class="start-bar">
      <button class="cta" data-start>${ICON.check} Start guided</button>
    </div>`;

  bindTextSize();
  $("[data-back]").addEventListener("click", () => { view = { screen:"home", phase: view.phase }; renderHome(); });
  app.querySelectorAll("[data-swap]").forEach(b => b.addEventListener("click", () => {
    const s = store.get().swaps || {};
    s[b.dataset.swap] = !s[b.dataset.swap];
    store.set({ swaps: s });
    renderWorkout();
  }));
  $("[data-start]").addEventListener("click", () => startGuided(w));
}

/* ================= EXTRA: MOBILITY & STRETCHING ================= */
function renderExtra(kind){
  const sec = EXTRA[kind];
  app.innerHTML = `
    <div class="topbar">
      <button class="back-btn" data-back>${ICON.back} Back</button>
      ${textSizeBtn()}
    </div>
    <div class="wrap">
      <span class="kicker">${esc(sec.kicker)}</span>
      <h1 style="font-size:clamp(40px,11vw,64px);margin:6px 0 4px">${esc(sec.title)}</h1>
      <p class="sub">${esc(sec.blurb)}</p>
      ${(() => { let n = 0; return sec.groups.map(g => `
        <div class="section-label"><span class="sl-text">${esc(g.label)}</span></div>
        ${g.items.map(ex => { n++; return `
        <div class="ex-row">
          <div class="ex-head">
            <span class="ex-badge extra-badge">${sec.tag}${n}</span>
            <span class="ex-name">${esc(ex.name)}</span>
          </div>
          <p class="ex-cue"><span class="ex-muscles">${esc(ex.by)}</span></p>
          ${vidThumb(ex)}
        </div>`; }).join("")}`).join(""); })()}
      <div class="note note-green">
        <strong>${esc(sec.noteTitle)}</strong> ${esc(sec.note)}
      </div>
    </div>`;
  bindTextSize();
  $("[data-back]").addEventListener("click", () => { view = { screen:"home", phase: view.phase }; renderHome(); window.scrollTo(0,0); });
}

/* ================= GOALS — ZERO TO HERO FLEXIBILITY SKILLS =================
   Structure borrowed from the r/flexibility community progressions (splits
   guides, Starting to Stretch): build tolerance with easy holds, go deeper,
   add active control, then practice the skill itself. All videos come from
   the same certified-expert pool as the libraries above. */
const GOALS = [
  { id:"front-split", tag:"FS", name:"Full Split",
    desc:"One leg forward, one leg back, hips on the floor.",
    how:"Do your level's routine 3 times a week, about 15 minutes. When the \"move up\" line feels true, start the next level.",
    levels:[
      { name:"Wake up the hips", weeks:"weeks 1–3", items:[
        { name:"Half Kneeling Hip Flexor Stretch", dose:"3 holds × 30 sec each leg", vid:"https://youtube.com/watch?v=vIDzsqJiAIo" },
        { name:"Hamstring Stretch + Strap (lying)", dose:"3 holds × 30 sec each leg", vid:"https://youtube.com/watch?v=Il1L75v6gq0" },
        { name:"Quad Stretch (lying on side)", dose:"2 holds × 30 sec each leg", vid:"https://youtube.com/watch?v=uRRwljV-Nlk" },
      ], up:"Move up when 30 seconds feels easy and nothing pulls or hurts." },
      { name:"Go deeper", weeks:"weeks 4–6", items:[
        { name:"Dynamic Half Kneeling", dose:"10 slow rocks, then 30-sec hold — 3× each leg", vid:"https://youtube.com/watch?v=_HrlhENbT0w" },
        { name:"Hamstring Stretch (sitting)", dose:"3 holds × 45 sec each leg", vid:"https://youtube.com/watch?v=wr_8aak4Wbc" },
        { name:"Pigeon Stretch", dose:"2 holds × 45 sec each side", vid:"https://youtube.com/watch?v=op-eDU9eNqM" },
      ], up:"Move up when your back knee slides further behind you than on day one." },
      { name:"Own the range", weeks:"weeks 7–10", items:[
        { name:"Standing Assisted Hip Flexion", dose:"3 × 10 slow lifts each leg", vid:"https://youtube.com/watch?v=I6l3oOE-zrk" },
        { name:"Straight Leg Raise", dose:"3 × 10 slow lifts each leg", vid:"https://youtube.com/watch?v=Ka19yzAlIGY" },
        { name:"Half Kneeling Sidebend + Rotation", dose:"3 holds × 30 sec each side", vid:"https://youtube.com/watch?v=CkeaVh1sOjI" },
      ], up:"Move up when you can lift your straight leg high without bending the knee." },
      { name:"The split", weeks:"week 11 and on", items:[
        { name:"Dynamic Half Kneeling, Extension", dose:"3 holds × 45 sec each leg", vid:"https://youtube.com/watch?v=NvL0Q7FqhoY" },
        { name:"Supported split practice", dose:"Hands on 2 chairs, slide down gently, hold 20–30 sec — 3×" },
        { name:"Hamstring Stretch + Strap (lying)", dose:"2 holds × 45 sec each leg", vid:"https://youtube.com/watch?v=Il1L75v6gq0" },
      ], up:"Goal reached when your hips touch the floor. Keep this routine weekly to keep it." },
    ]},
  { id:"side-split", tag:"SS", name:"Open-Leg Split",
    desc:"Legs out to the sides, sitting flat on the floor.",
    how:"Do your level's routine 3 times a week, about 15 minutes. Go slow — inner thighs need patience.",
    levels:[
      { name:"Open the groin", weeks:"weeks 1–3", items:[
        { name:"Adductor Rock Back", dose:"3 × 10 slow rocks each side", vid:"https://youtube.com/watch?v=1sSnSh-yKJU" },
        { name:"Figure 4 Stretch", dose:"3 holds × 30 sec each side", vid:"https://youtube.com/watch?v=-g0nuyTHMrI" },
        { name:"IT Band Stretch (standing)", dose:"3 holds × 30 sec each side", vid:"https://youtube.com/watch?v=wzDoSQ8-GWY" },
      ], up:"Move up when the rock back feels loose and easy." },
      { name:"Longer holds", weeks:"weeks 4–7", items:[
        { name:"Adductor Rock Back Stretch", dose:"3 holds × 45 sec each side", vid:"https://youtube.com/watch?v=EfoutrDC5tY" },
        { name:"Pigeon Stretch", dose:"2 holds × 45 sec each side", vid:"https://youtube.com/watch?v=op-eDU9eNqM" },
        { name:"Knee-to-Opposite-Shoulder", dose:"2 holds × 30 sec each side", vid:"https://youtube.com/watch?v=ntUXh7qiyr0" },
      ], up:"Move up when you can sit in a wide leg position without your back rounding hard." },
      { name:"The wide split", weeks:"week 8 and on", items:[
        { name:"Loosen stiff hips", dose:"Follow along — 1 round", vid:"https://youtube.com/shorts/yPvvMvOHal4" },
        { name:"Supported wide split practice", dose:"Legs wide, hands on the floor or a chair in front, sink gently, hold 20–30 sec — 3×" },
        { name:"Adductor Rock Back Stretch", dose:"2 holds × 60 sec each side", vid:"https://youtube.com/watch?v=EfoutrDC5tY" },
      ], up:"Goal reached when you sit flat in the wide split. Keep it weekly to keep it." },
    ]},
  { id:"toe-touch", tag:"TT", name:"Touch Your Toes",
    desc:"Standing, legs straight, fingers to the floor.",
    how:"Do your level's routine 3 times a week, about 10–15 minutes. Never bounce into pain — slow and breathing.",
    levels:[
      { name:"Unlock your back", weeks:"weeks 1–2", items:[
        { name:"Double Knee to Chest", dose:"3 holds × 30 sec", vid:"https://youtube.com/watch?v=5R7eWaNWO3U" },
        { name:"Child's Pose + Sidebend", dose:"3 holds × 30 sec each side", vid:"https://youtube.com/watch?v=2FMOcD_jY5A" },
        { name:"Calf Stretch + Strap (sitting)", dose:"3 holds × 30 sec each leg", vid:"https://youtube.com/watch?v=6ifswsHkwlA" },
      ], up:"Move up when your lower back feels warm and loose after these." },
      { name:"The back of the legs", weeks:"weeks 3–5", items:[
        { name:"Hamstring Stretch (sitting)", dose:"3 holds × 45 sec each leg", vid:"https://youtube.com/watch?v=wr_8aak4Wbc" },
        { name:"Hamstring Stretch + Strap (lying)", dose:"3 holds × 45 sec each leg", vid:"https://youtube.com/watch?v=Il1L75v6gq0" },
        { name:"Seated Spinal Flexion + Ball", dose:"3 holds × 30 sec", vid:"https://youtube.com/watch?v=Dj1QWmZj1Sc" },
      ], up:"Move up when you can reach past your knees easily, back relaxed." },
      { name:"Stand and reach", weeks:"weeks 6–8", items:[
        { name:"Hamstring stretch", dose:"Follow along — 1 round", vid:"https://youtube.com/shorts/01kXO_0cxxo" },
        { name:"Inchworm", dose:"3 × 5 slow walkouts", vid:"https://youtube.com/watch?v=a38ewEsSqGY" },
        { name:"Sit and Reach", dose:"5 tries, 10-sec hold each", vid:"https://youtube.com/watch?v=CzWhgLBEqXE" },
      ], up:"Move up when your fingertips pass your ankles." },
      { name:"The toe touch", weeks:"week 9 and on", items:[
        { name:"Standing toe touch practice", dose:"Stand tall, roll down slowly, hang easy 20 sec — 5×" },
        { name:"Inchworm", dose:"2 × 5 slow walkouts", vid:"https://youtube.com/watch?v=a38ewEsSqGY" },
        { name:"Sit and Reach", dose:"3 tries, 20-sec hold each", vid:"https://youtube.com/watch?v=CzWhgLBEqXE" },
      ], up:"Goal reached when your fingers touch the floor, legs straight. Keep it weekly to keep it." },
    ]},
  { id:"deep-squat", tag:"DS", name:"Deep Squat",
    desc:"Sit all the way down, heels on the floor, relaxed.",
    how:"Do your level's routine 3 times a week, about 10 minutes. This one helps every leg exercise in your program too.",
    levels:[
      { name:"Ankles first", weeks:"weeks 1–2", items:[
        { name:"Knee-to-Wall (standing)", dose:"3 × 10 slow each side", vid:"https://youtube.com/watch?v=KmiPXKmoUbs" },
        { name:"Calf Stretch (knee bent)", dose:"3 holds × 30 sec each leg", vid:"https://youtube.com/watch?v=0dKsDOnCcy4" },
      ], up:"Move up when your knee gets closer to the wall without the heel lifting." },
      { name:"Open the hips", weeks:"weeks 3–5", items:[
        { name:"90/90 Hip Transitions", dose:"3 × 8 slow each way", vid:"https://youtube.com/watch?v=Y-L0s5uSQ-E" },
        { name:"Quadruped Rock Back", dose:"3 × 10 slow", vid:"https://youtube.com/watch?v=Quw9DaEOoa8" },
        { name:"Knee-to-Wall (half kneeling)", dose:"3 × 10 slow each side", vid:"https://youtube.com/watch?v=Y2bimE51myU" },
      ], up:"Move up when you can rock back without your lower back tucking hard." },
      { name:"Sit deep", weeks:"weeks 6–8", items:[
        { name:"Adductor Rock Back", dose:"3 × 10 slow each side", vid:"https://youtube.com/watch?v=1sSnSh-yKJU" },
        { name:"Supported deep squat", dose:"Hold a doorframe or pole, sit all the way down, 3 × 30 sec" },
        { name:"Loosen stiff hips", dose:"Follow along — 1 round", vid:"https://youtube.com/shorts/yPvvMvOHal4" },
      ], up:"Move up when 30 seconds in the supported squat feels comfortable." },
      { name:"The deep squat", weeks:"week 9 and on", items:[
        { name:"Deep squat practice", dose:"No support, sit all the way down, heels down, 3 × 30–60 sec" },
        { name:"90/90 Hip Transitions", dose:"2 × 8 slow each way", vid:"https://youtube.com/watch?v=Y-L0s5uSQ-E" },
      ], up:"Goal reached when you sit deep, heels down, for a full minute. Use it daily to keep it." },
    ]},
];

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
      <h1 style="font-size:clamp(40px,11vw,64px);margin:6px 0 4px">${esc(g.name)}</h1>
      <p class="sub">${esc(g.desc)}</p>
      <div class="note note-green" style="margin-bottom:20px">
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
      ${done ? `
      <div class="note note-green">
        <strong>Goal reached.</strong> Do the last level once a week to keep what you built.
      </div>` : ""}
    </div>`;
  bindTextSize();
  $("[data-back]").addEventListener("click", () => { view = { screen:"home", phase: view.phase }; renderHome(); window.scrollTo(0,0); });
  app.querySelectorAll("[data-lvl]").forEach(b => b.addEventListener("click", () => {
    const lv = store.get().goalLvl || {};
    lv[id] = Number(b.dataset.lvl);
    store.set({ goalLvl: lv });
    navigator.vibrate?.(40);
    renderGoal(id);
    window.scrollTo(0,0);
  }));
}

/* ================= GUIDED MODE ================= */
function parseSets(dose){
  const m = dose.match(/(\d)\s*[–-]\s*(\d)\s*sets/) || dose.match(/(\d)\s*sets/);
  if (!m) return 2;
  return Math.max(1, Math.min(Number(m[1]), 4));
}

function buildSteps(w){
  const swaps = store.get().swaps || {};
  const steps = [];
  for (const g of w.groups){
    const items = g.items.map(raw => resolveEx(raw, swaps));
    const rest = REST[g.type];
    // superset rounds: A + B back-to-back, rest only AFTER the pair (as per program)
    const sets = Math.max(...items.map(e => parseSets(e.dose)));
    for (let s = 1; s <= sets; s++){
      steps.push({ pair: items, setNum: s, setTotal: sets, rest, group: g.label });
    }
  }
  return steps;
}

function startGuided(w){
  guided = { steps: buildSteps(w), idx: 0, timerId: null };
  requestWakeLock();
  renderGuidedStep();
  window.scrollTo(0,0);
}

async function requestWakeLock(){
  try { wakeLock = await navigator.wakeLock?.request("screen"); } catch { wakeLock = null; }
}

function renderGuidedStep(){
  const st = guided.steps[guided.idx];
  const total = guided.steps.length;
  const exBlock = (ex, i) => `
    <div class="g-ex">
      <div class="g-ex-head">
        ${ex.badge ? `<span class="ex-badge ${i===0?'on':''}">${ex.badge}</span>` : `<span class="ex-badge wu on">WU</span>`}
        <span class="g-ex-name">${esc(ex.name)}</span>
      </div>
      <p class="g-ex-dose">${esc(ex.dose)}</p>
      ${vidThumb(ex, true)}
    </div>`;
  const body = st.pair.length === 2
    ? `${exBlock(st.pair[0],0)}<div class="g-then">then</div>${exBlock(st.pair[1],1)}`
    : exBlock(st.pair[0],0);
  app.innerHTML = `
    <div class="wrap guided">
      <div class="guided-top">
        <div class="topbar" style="position:static;padding:0 0 4px;background:none">
          <button class="back-btn" data-quit>${ICON.back} Exit</button>
          ${textSizeBtn()}
        </div>
        <div class="progress-rail" aria-hidden="true">
          ${guided.steps.map((_,i)=>`<span class="${i<=guided.idx?'done':''}"></span>`).join("")}
        </div>
      </div>
      <div class="guided-mid">
        <span class="g-kicker">${esc(st.group)}${st.setTotal > 1 ? ` · Round ${st.setNum} of ${st.setTotal}` : ""}</span>
        ${body}
      </div>
      <div class="guided-actions">
        <button class="done-btn" data-done>${ICON.check} Done — rest</button>
      </div>
    </div>
    <span class="sr-only" aria-live="polite">${esc(st.group)}, round ${st.setNum} of ${st.setTotal}: ${st.pair.map(e=>esc(e.name)).join(", then ")}</span>`;
  bindTextSize();
  $("[data-quit]").addEventListener("click", quitGuided);
  $("[data-done]").addEventListener("click", () => {
    if (guided.idx === guided.steps.length - 1){ finishWorkout(); return; }
    startRest(st);
  });
}

function startRest(st){
  const next = guided.steps[guided.idx+1];
  const sameAgain = next.group === st.group;
  guided.restTotal = st.rest[0];
  guided.restLeft = st.rest[0];
  renderRest(next, sameAgain, st.rest);
  clearInterval(guided.timerId);
  guided.timerId = setInterval(() => {
    guided.restLeft--;
    if (guided.restLeft <= 0){
      clearInterval(guided.timerId);
      navigator.vibrate?.([120, 80, 120]);
      guided.idx++;
      renderGuidedStep();
      window.scrollTo(0,0);
    } else {
      updateRestRing();
    }
  }, 1000);
}

function renderRest(next, sameAgain, options){
  const nextNames = next.pair.map(e=>e.name).join(" + ");
  const nextLine = sameAgain
    ? `Same again${next.setTotal>1 ? ` — round ${next.setNum} of ${next.setTotal}` : ""}`
    : `Next: <b>${esc(next.group)}</b> — ${esc(nextNames)}`;
  const fmtOpt = (s) => s >= 120 ? "2 min" : s >= 60 ? "1 min" : `${s} sec`;
  app.innerHTML = `
    <div class="wrap guided">
      <div class="rest-wrap">
        <span class="rest-label">Rest</span>
        <div class="ring" role="timer" aria-label="Rest time remaining">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle class="track" cx="50" cy="50" r="45" fill="none" stroke-width="6"/>
            <circle class="bar" cx="50" cy="50" r="45" fill="none" stroke-width="6"
              stroke-linecap="round" stroke-dasharray="282.7" stroke-dashoffset="0"/>
          </svg>
          <span class="ring-time" id="restTime">${guided.restLeft}</span>
        </div>
        <div class="rest-options" role="group" aria-label="Rest duration">
          ${options.map((s,i) => `<button class="rest-opt ${guided.restTotal===s?'on':''}" data-rest="${s}" aria-pressed="${guided.restTotal===s}">${fmtOpt(s)}</button>`).join("")}
        </div>
        <p class="rest-next">${nextLine}</p>
      </div>
      <div class="guided-actions">
        <button class="done-btn" data-next-now>Keep going</button>
        <button class="ghost-btn" data-skip>Skip rest</button>
      </div>
    </div>`;
  app.querySelectorAll("[data-rest]").forEach(b => b.addEventListener("click", () => {
    guided.restTotal = Number(b.dataset.rest);
    guided.restLeft = guided.restTotal;
    app.querySelectorAll("[data-rest]").forEach(x => {
      const on = Number(x.dataset.rest) === guided.restTotal;
      x.classList.toggle("on", on);
      x.setAttribute("aria-pressed", String(on));
    });
    updateRestRing();
  }));
  const advance = () => { clearInterval(guided.timerId); guided.idx++; renderGuidedStep(); window.scrollTo(0,0); };
  $("[data-skip]").addEventListener("click", advance);
  $("[data-next-now]").addEventListener("click", advance);
}

function updateRestRing(){
  const t = $("#restTime");
  if (!t) return;
  t.textContent = guided.restLeft;
  const bar = app.querySelector(".ring .bar");
  const frac = guided.restTotal > 0 ? guided.restLeft / guided.restTotal : 0;
  bar.style.strokeDashoffset = String(282.7 * (1 - frac));
}

function finishWorkout(){
  clearInterval(guided?.timerId);
  navigator.vibrate?.([200, 100, 200]);
  const w = getWorkout();
  const done = getDoneMap();
  done[dayKey(new Date())] = (done[dayKey(new Date())] || 0) + 1;
  store.set({ done });
  store.set({ totalWorkouts: (store.get().totalWorkouts || 0) + 1, lastWorkout: w.n });
  // immediate reward (Atomic Habits law 4): show progress the second they finish
  const wc = weekCount(0), streak = computeStreak();
  const reward = wc >= 3
    ? `Week complete ✓${streak > 1 ? ` — ${streak} weeks in a row` : ""}`
    : `${wc} of 3 this week — keep going`;
  releaseWakeLock();
  app.innerHTML = `
    <div class="wrap guided">
      <div class="finish-wrap">
        <div class="finish-mark"><svg width="38" height="38" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12.5l5.5 5.5L20 6.5" stroke="#7fbf6b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        <span class="kicker">Workout ${w.n} · ${esc(w.name)}</span>
        <h1>Done.</h1>
        <p class="sub">Now rest. Next workout in at least one day.</p>
        <p class="fin-week">${reward}</p>
      </div>
      <div class="guided-actions">
        <button class="done-btn" data-home>Back to program</button>
      </div>
    </div>`;
  $("[data-home]").addEventListener("click", () => { guided=null; view={screen:"home",phase:view.phase}; renderHome(); });
}

function quitGuided(){
  clearInterval(guided?.timerId);
  guided = null;
  releaseWakeLock();
  renderWorkout();
}

async function releaseWakeLock(){
  try { await wakeLock?.release(); } catch {}
  wakeLock = null;
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-play]");
  if (btn) hydrateVideo(btn);
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && guided) requestWakeLock();
});

applyTextSize();
renderHome();
