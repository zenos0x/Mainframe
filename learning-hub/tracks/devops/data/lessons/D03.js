// D03: SDLC, Agile, Scrum and Kanban
D.lessons.D03 = {
  "title": "SDLC, Agile, Scrum and Kanban",
  "summary": "The software lifecycle and the agile methods DevOps teams use to plan, track and deliver work in small slices.",
  "lead": "Every engineering team plans work somehow. You will meet Scrum or Kanban in almost every DevOps job, so know the vocabulary.",
  "html": [
    "<h3>SDLC models</h3>\n",
    "<ul><li><strong>Waterfall</strong>: requirements, design, build, test, deploy, in strict order. Fine when requirements never change; slow to react.</li><li><strong>Agile</strong>: work in short cycles, deliver working software often, adapt to feedback.</li><li><strong>DevOps</strong> extends agile by automating delivery and operations so each cycle can reach production.</li></ul>\n",
    "<h3>Scrum in one page</h3>\n",
    "<p>Scrum organises work into fixed <strong>sprints</strong> (usually 2 weeks).</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Element</th><th>Meaning</th></tr></thead><tbody><tr><td>Product owner</td><td>Decides priorities in the backlog</td></tr><tr><td>Scrum master</td><td>Helps the team follow the process and removes blockers</td></tr><tr><td>Developers</td><td>Do the work, including testing and operations</td></tr><tr><td>Product backlog</td><td>Ordered list of everything wanted</td></tr><tr><td>Sprint backlog</td><td>Items chosen for this sprint</td></tr><tr><td>Daily stand-up</td><td>15 minutes: yesterday, today, blockers</td></tr><tr><td>Sprint review</td><td>Demo to stakeholders</td></tr><tr><td>Retrospective</td><td>What to keep, stop and change</td></tr></tbody></table></div>\n",
    "<p>A <strong>user story</strong> reads \"As a (who), I want (what), so that (why)\" and has <strong>acceptance criteria</strong>, such as \"the pipeline fails if test coverage drops below 80%\".</p>\n",
    "<h3>Kanban in one page</h3>\n",
    "<p>Kanban is a board with columns (To do, In progress, Review, Done) and a <strong>work-in-progress (WIP) limit</strong> per column. It suits operations and support teams because work arrives unpredictably. The rule: finish things before starting new ones.</p>\n",
    "<h3>Worked example: a DevOps story</h3>\n",
    "<p>Story: \"As a developer, I want every pull request to run the unit tests automatically, so that broken code never reaches the main branch.\" Acceptance criteria:</p>\n",
    "<ul><li>A workflow runs on every pull request.</li><li>A failing test blocks the merge.</li><li>Results appear in the pull request within 10 minutes.</li></ul>\n",
    "<p>Tasks: write the workflow file, add branch protection, document it in the README.</p>\n",
    "<h3>Tools</h3>\n",
    "<p>Jira, Azure Boards, GitHub Projects, GitLab Issues and Trello all hold backlogs and boards. Learn one; the ideas transfer.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Agile does not mean \"no documentation\" or \"no planning\". It means planning in small, repeated steps.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"Scrum or Kanban for an ops team?\" Kanban fits interrupt-driven work; Scrum fits planned project work. Many platform teams mix both.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create a free GitHub Project board for this study plan with To do, Doing and Done columns, one card per phase.</p>"
  ].join(""),
  "mins": 2
};
D.quiz.D03 = [
  ["What is a WIP limit?", "A cap on how many items may be in a column at once, so the team finishes work before starting more."],
  ["How long is a typical sprint?", "One to four weeks, most often two."],
  ["What is a retrospective for?", "The team reviews how it worked and agrees improvements for the next cycle."]
];
