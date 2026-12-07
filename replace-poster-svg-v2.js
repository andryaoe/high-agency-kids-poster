const fs = require("fs");

const file = "index.html";

if (!fs.existsSync(file)) {
  console.error("ERROR: index.html tidak ditemukan!");
  process.exit(1);
}

let html = fs.readFileSync(file, "utf8");

// Simpan backup sebelum perubahan
fs.writeFileSync("index-backup-before-v2.html", html);

const poster = `
<section class="kids-poster-v2">
<style>
.kids-poster-v2 {
  --ink: #172b3a;
  --blue: #3978e8;
  --yellow: #ffd65a;
  --green: #43ad83;
  --pink: #f28b80;
  font-family: Arial, sans-serif;
  color: var(--ink);
  background: #fffdf6;
  padding: 36px 22px;
  border-radius: 22px;
  max-width: 1100px;
  margin: 30px auto;
}
.kids-poster-v2 * { box-sizing: border-box; }
.kids-poster-v2 .hero {
  text-align: center;
  padding: 30px 10px;
}
.kids-poster-v2 .eyebrow {
  display: inline-block;
  background: #e8f0ff;
  color: var(--blue);
  padding: 8px 16px;
  border-radius: 30px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 1px;
}
.kids-poster-v2 h1 {
  font-size: clamp(38px, 7vw, 68px);
  line-height: 1;
  margin: 20px 0 14px;
  letter-spacing: -2px;
}
.kids-poster-v2 h1 span { color: var(--blue); }
.kids-poster-v2 .subtitle {
  font-size: 19px;
  line-height: 1.5;
  max-width: 600px;
  margin: auto;
}
.kids-poster-v2 .main-message {
  background: var(--yellow);
  border-radius: 18px;
  text-align: center;
  padding: 20px;
  margin: 20px 0 30px;
  font-size: 23px;
  font-weight: 900;
}
.kids-poster-v2 .cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.kids-poster-v2 .card {
  border: 2px solid #e9e7df;
  border-radius: 18px;
  padding: 22px 18px;
  background: white;
}
.kids-poster-v2 .number {
  font-size: 13px;
  font-weight: 900;
  letter-spacing: 1px;
  opacity: .65;
}
.kids-poster-v2 .emoji {
  font-size: 43px;
  margin: 13px 0;
}
.kids-poster-v2 h2 {
  font-size: 23px;
  margin: 8px 0;
}
.kids-poster-v2 .card p {
  font-size: 15px;
  line-height: 1.55;
  margin: 8px 0;
}
.kids-poster-v2 .example {
  background: #f4f5f7;
  border-radius: 10px;
  padding: 12px;
  margin-top: 14px;
  font-size: 14px;
  line-height: 1.5;
}
.kids-poster-v2 .blue { border-top: 7px solid var(--blue); }
.kids-poster-v2 .green { border-top: 7px solid var(--green); }
.kids-poster-v2 .pink { border-top: 7px solid var(--pink); }
.kids-poster-v2 .challenge {
  background: #172b3a;
  color: white;
  padding: 28px;
  margin-top: 25px;
  border-radius: 18px;
  text-align: center;
}
.kids-poster-v2 .challenge h2 {
  font-size: 28px;
  margin-top: 0;
}
.kids-poster-v2 .challenge p {
  font-size: 17px;
  line-height: 1.7;
}
.kids-poster-v2 .footer {
  text-align: center;
  font-weight: 800;
  font-size: 16px;
  padding: 25px 10px 5px;
}
@media(max-width:700px) {
  .kids-poster-v2 { padding: 22px 14px; }
  .kids-poster-v2 .cards { grid-template-columns: 1fr; }
  .kids-poster-v2 .card { padding: 20px; }
}
@media print {
  .kids-poster-v2 {
    margin: 0;
    border-radius: 0;
    max-width: none;
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
  .kids-poster-v2 .cards { grid-template-columns: repeat(3, 1fr); }
}
</style>

<div class="hero">
  <div class="eyebrow">YOUR SUPERPOWER STARTS HERE</div>
  <h1>BE A <span>DOER!</span></h1>
  <p class="subtitle">
    You don't have to wait for someone to tell you what to do.
    Think for yourself, try new things, and make things happen!
  </p>
</div>

<div class="main-message">
  THINK CLEARLY. TAKE ACTION. BE BRAVE.
</div>

<div class="cards">
  <div class="card blue">
    <div class="number">SUPERPOWER 01</div>
    <div class="emoji">🧠</div>
    <h2>THINK CLEARLY</h2>
    <p>Don't just follow the crowd. Ask questions and find out what is true.</p>
    <div class="example">
      <strong>TRY THIS:</strong><br>
      Stop. Think. Ask: "Does this make sense?"
    </div>
  </div>

  <div class="card green">
    <div class="number">SUPERPOWER 02</div>
    <div class="emoji">🚀</div>
    <h2>TAKE ACTION</h2>
    <p>Don't wait for everything to be perfect. Start small and learn as you go.</p>
    <div class="example">
      <strong>TRY THIS:</strong><br>
      See a mess? Don't wait. Start cleaning!
    </div>
  </div>

  <div class="card pink">
    <div class="number">SUPERPOWER 03</div>
    <div class="emoji">💡</div>
    <h2>THINK FOR YOURSELF</h2>
    <p>It's okay to have a different idea. Be kind, speak up, and explain why.</p>
    <div class="example">
      <strong>TRY THIS:</strong><br>
      Say: "I have another idea. What if we try this?"
    </div>
  </div>
</div>

<div class="challenge">
  <h2>YOUR DAILY CHALLENGE</h2>
  <p>
    ① Notice a problem.<br>
    ② Think of a solution.<br>
    ③ Try something today!<br>
    ④ Learn from what happens.
  </p>
  <h2>YOU CAN MAKE THINGS HAPPEN!</h2>
</div>

<div class="footer">
  Be kind. Be curious. Be a doer.
</div>
</section>
`;

const marker = '<!-- HIGH_AGENCY_POSTER_V2 -->';

if (html.includes(marker)) {
  console.log("Poster V2 marker already exists. No changes made.");
  process.exit(0);
}

// Replace an existing poster section if identified,
// otherwise append the new poster before the closing body tag.
const existing = html.match(/<section[^>]*id=["']poster["'][^>]*>[\s\S]*?<\/section>/i);

if (existing) {
  html = html.replace(existing[0], marker + poster);
} else {
  html = html.replace("</body>", marker + poster + "\n</body>");
}

fs.writeFileSync(file, html, "utf8");

console.log("SUCCESS: Poster V2 installed!");
console.log("Backup: index-backup-before-v2.html");
console.log("Open index.html in your browser to preview.");
