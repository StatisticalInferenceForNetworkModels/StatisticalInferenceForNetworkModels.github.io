// ================================================================
//  SINM 2027 — everything on the 2027 page comes from this file.
//  To make next year's page: copy this file to 2028.js and edit it.
//  Text between the ` backticks is ordinary HTML.
// ================================================================
SINM.addYear({
  year: 2027,
  tagline: "A NetSci 2027 Satellite Symposium",
  date: "Monday, May 17, 2027",
  city: "Dresden, Germany",
  hero: "/assets/images/dresden.png",          // banner photo, kept in /assets/images/

  // Left-hand sidebar
  keyDates: [
    "Abstract deadline: TBA",
    "Notifications: TBA",
    "Symposium: Monday, May 17, 2027 (full day)"
  ],
  links: [
    ["NetSci 2027", "https://netsci2027.github.io/"],
    ["Submit an abstract", "mailto:submissions@sinm.network"],
    ["Example abstract (PDF)", "/assets/files/SINM2018_paper_9.pdf"]
  ],

  // Main text of the page
  intro: `
<h1>Welcome</h1>
<p>The <strong>Statistical Inference for Network Models</strong> symposium is a satellite of the
<a href="https://netsci2027.github.io/" target="_blank" rel="noopener">NetSci 2027 conference</a>.
SINM 2027 will be held <strong>onsite on Monday, May 17, 2027</strong> as a full-day event in
Dresden, Germany. SINM will feature a mix of invited and contributed talks.
All attendees of this symposium must be registered for the
<a href="https://netsci2027.github.io/" target="_blank" rel="noopener">NetSci 2027 conference</a> to attend.</p>

<h1>Call for Abstracts</h1>
<p>The deadline for abstract submission will be announced soon, and acceptance notifications will be sent soon afterwards.
<em>There will be no published proceedings for this satellite.</em></p>
<p>Submit your abstract by email to <a href="mailto:submissions@sinm.network">submissions@sinm.network</a>,
and see the <a href="#instructions">requirements below</a>.</p>
<p>We invite abstracts of new and/or previously published work for contributed talks at the symposium.
We hope for a broad range of topics to be covered, across theory, methodology, and application to empirical network data. Potential topics include:</p>
<ul>
  <li>Generative models for network structure</li>
  <li>Causal inference with networks</li>
  <li>Inference of time-evolving networks</li>
  <li>Network inference and machine learning</li>
  <li>Robust network inference</li>
  <li>Community structure, hierarchical structure, block modeling</li>
  <li>Ranking and linear hierarchy in networks</li>
  <li>Network regression</li>
  <li>Network clustering</li>
  <li>Model selection, comparison, and validation</li>
  <li>Statistical computing for network problems</li>
  <li>Detectability limits for statistical network models</li>
  <li>Network comparison</li>
  <li>Prediction and anomaly detection</li>
  <li>Network representation learning and network embeddings</li>
  <li>Bayesian nonparametrics for networks</li>
  <li>Graphon estimation</li>
  <li>Interfaces with spectral methods for networks</li>
  <li>Model-based knowledge discovery</li>
  <li>New domains of application</li>
  <li>New models for applied problems</li>
</ul>

<h1 id="instructions">Extended Abstract Instructions</h1>
<ul>
  <li>Extended abstract format. <a href="/assets/files/SINM2018_paper_9.pdf">Example from 2018</a>.</li>
  <li>1-page maximum, PDF format.</li>
  <li>The PDF may contain a figure.</li>
  <li><strong style="color:#c0392b">Please remove all author names and affiliations from the abstract. Reviews will be double-blind.</strong></li>
  <li>Deadline: to be announced.</li>
</ul>
<p>All abstracts will be considered for contributed talks, with some abstracts being allocated to posters depending on the number of submissions.
Submit by sending the abstract to <a href="mailto:submissions@sinm.network">submissions@sinm.network</a>.</p>

<h1>Symposium Details</h1>
<p>This satellite focuses on the development and application of statistical inference tools for networks. It addresses intersecting trends, whereby network data, hypotheses about network structure, and the processes that create those patterns are increasingly sophisticated. Statistical inference for network models offers a principled and effective approach for understanding and testing such richly annotated network data and network hypotheses.</p>
<p>This 14th installment of the SINM satellite symposium will be an opportunity to reflect on the progress and achievements that have been made in the field of statistical inference in network science. The development of new tools and their application for understanding real systems is now a major community effort in network science. Increasingly, new applications and richer data sets offer new opportunities for developing and applying the principled techniques of statistical inference to networks. In this spirit, SINM brings together theoretical and applied researchers from across network science, including machine learning, statistics, social network analysis, and physics. This broad cross-section of disciplines shares problems and even approaches, but each discipline brings a different perspective, emphasis, and vocabulary.</p>
<p>The schedule will include longer talks by invited speakers, with the remaining time divided among contributed talks, lunch, and two coffee breaks for exchanging ideas.</p>
<p><em>There will be no published proceedings for this satellite.</em></p>
`,

  // Schedule: one line per slot. Leave speaker and type empty for breaks.
  // Set to null (schedule: null,) to hide the Schedule section.
  schedule: [
    { time: "TBA", title: "The full schedule will be posted after abstract notifications.", speaker: "", type: "" }
  ],

  // Invited speakers: { name, affiliation, url } — title and abstract are optional.
  invited: [
    { name: "To be announced", affiliation: "" }
  ],

  organizers: [
    { name: "Alec Kirkley*", affiliation: "University of Hong Kong", url: "https://aleckirkley.netlify.app/" },
    { name: "Avanti Athreya", affiliation: "Johns Hopkins University", url: "https://engineering.jhu.edu/ams/faculty/avanti-athreya/" },
    { name: "George Cantwell", affiliation: "University of Cambridge", url: "https://www.george-cantwell.com/" },
    { name: "Caterina De Bacco", affiliation: "TU Delft", url: "https://www.cdebacco.com/" },
    { name: "Robert Lunde", affiliation: "Washington University in St. Louis", url: "https://rslunde.github.io/" }
  ],
  // Shown under the organizer list (HTML allowed). Leave out to show nothing.
  organizersNote: `* Contact organizer: <a href="mailto:alec.w.kirkley@gmail.com">alec.w.kirkley@gmail.com</a>`
});
