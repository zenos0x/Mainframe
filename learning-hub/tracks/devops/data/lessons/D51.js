// D51: IBM Dependency Based Build (DBB) and zAppBuild
D.lessons.D51 = {
  "title": "IBM Dependency Based Build (DBB) and zAppBuild",
  "summary": "Build COBOL, PL/I, assembler and JCL from Git with dependency analysis: full builds, impact builds and build properties.",
  "lead": "DBB is IBM's toolkit for building z/OS applications from Git. zAppBuild is IBM's open-source sample build framework on top of it, and the one most teams adopt and customise.",
  "html": [
    "<h3>What DBB provides</h3>\n",
    "<ul><li>A <strong>Groovy-based API</strong> (run with <code>groovyz</code> on z/OS USS) to copy source from USS to datasets, run compile and link steps, and capture results.</li><li>A <strong>dependency scanner</strong> that reads source to find copybooks, called programs and includes.</li><li>A <strong>metadata store</strong> recording which files depend on which, so a copybook change can find every program to rebuild: the <strong>impact build</strong>.</li><li>Build reports with return codes and logs for each step.</li></ul>\n",
    "<p>Because compilers run on z/OS, the build step executes on the host (USS), driven by a pipeline.</p>\n",
    "<h3>zAppBuild structure</h3>\n",
    "<figure class=\"code\"><figcaption><span>Output</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>dbb-zappbuild/\n  build.groovy                 # entry point\n  build-conf/                  # global defaults (datasets, compiler settings)\n  languages/\n    Cobol.groovy  LinkEdit.groovy  Assembler.groovy  DBDgen.groovy  ...\n  utilities/</code></pre></figure>\n",
    "<p>Per application you add <code>application-conf/</code>:</p>\n",
    "<figure class=\"code\"><figcaption><span>Output</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>application-conf/\n  application.properties       # source mapping and options\n  file.properties              # per-file overrides\n  Cobol.properties             # compile options for COBOL\n  LinkEdit.properties\n  datasets.properties          # target datasets and HLQs</code></pre></figure>\n",
    "<p>Examples:</p>\n",
    "<figure class=\"code\"><figcaption><span>PROPERTIES</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code># application.properties\napplication=payments\napplicationSrcDirs=${workspace}/${application}\nbuildOrder=BMS,Cobol,LinkEdit\nmainBuildBranch=main\n\n# Cobol.properties\ncobol_compilerVersion=V6\ncobol_compileParms=LIB,NOSEQ,TEST\ncobol_dependencySearch=search:${workspace}/${application}/copybook/*.cpy\ncobol_sourceFiles=**/*.cbl\n\n# file.properties (per-file override; the file pattern follows the double colon)\ncobol_compileParms = LIB,NOSEQ,OPT(<span class=\"n\">2</span>) :: **/PAYCALC.cbl</code></pre></figure>\n",
    "<p>(Property names and syntax differ between zAppBuild versions; read the README of the version you use.)</p>\n",
    "<h3>Running a build</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>$DBB_HOME/bin/groovyz /var/dbb/dbb-zappbuild/build.groovy \\\n  --workspace /u/ci/workspace \\\n  --application payments \\\n  --outDir /u/ci/out \\\n  --hlq CI.PAYMENTS \\\n  --fullBuild</code></pre></figure>\n",
    "<div class=\"tw\"><table><thead><tr><th>Option</th><th>Meaning</th></tr></thead><tbody><tr><td><code>--fullBuild</code></td><td>build every file in the application's build scope</td></tr><tr><td><code>--impactBuild</code></td><td>build files changed since the last successful build, plus every file that depends on them</td></tr><tr><td><code>--sourceDir</code> / <code>--workspace</code></td><td>where Git working trees live</td></tr><tr><td><code>--hlq</code></td><td>high-level qualifier for build datasets</td></tr><tr><td><code>--logEncoding</code>, <code>--verbose</code>, <code>--propFiles</code></td><td>logging and properties</td></tr></tbody></table></div>\n",
    "<p>After a build, DBB writes <code>BuildReport.json</code> and <code>BuildReport.html</code>, with step return codes and links to logs, which your pipeline publishes.</p>\n",
    "<h3>Impact analysis in practice</h3>\n",
    "<p>Change copybook <code>PAYREC.cpy</code> and run <code>--impactBuild</code>. DBB finds all programs that COPY it (from the metadata store populated by earlier builds), recompiles them, re-links dependent load modules, and ignores everything else. A first full build seeds the store. Use a <strong>baseline</strong> reference (the last production tag) to detect changes since release: <code>--baselineRef refs/tags/v2026.02.1</code> (check the exact option in your zAppBuild version). <strong>Why this matters</strong>: it shrinks builds from hours to minutes and prevents the classic production abend caused by a program not being recompiled after a copybook change (an S0C7 or S0C4 from a record-layout mismatch).</p>\n",
    "<h3>Packaging</h3>\n",
    "<p>After a successful build, DBB's packaging script (for example <code>PackageBuildOutputs.groovy</code>) collects load modules, DBRMs and other outputs into a <strong>tar archive</strong> with a manifest of what was built and from which commit. That package is uploaded to an artifact repository (Artifactory or Nexus) and is what deployment tools promote across environments. This is the mainframe version of \"build once, deploy many\".</p>\n",
    "<h3>Alternatives and complements</h3>\n",
    "<p>Endevor and ChangeMan ZMF have their own processors and are adding Git integrations; IBM Wazi and IBM DevOps products wrap DBB; Rocket and OpenText offer other build and development tools. The principle (dependency-aware, repeatable builds from Git) is the same, so you can transfer the concepts.</p>\n",
    "<h3>Worked example: a copybook change</h3>\n",
    "<p>Scenario: the field <code>PAY-AMOUNT</code> grows from <code>PIC 9(7)V99</code> to <code>PIC 9(9)V99</code> in <code>PAYREC.cpy</code>.</p>\n",
    "<ol><li>Commit and push on a feature branch.</li><li>The pipeline runs <code>--impactBuild</code>. Output lists: <code>PAYCALC</code>, <code>PAYRPT</code>, <code>PAYLOAD</code> recompiled; unrelated 200 programs skipped.</li><li>Link-edit completes; build report shows all steps RC 0004 or lower.</li><li>The package manifest names the three modules and the Git commit.</li><li>Unit tests for those programs run, then deployment proceeds. In the old process, someone might have forgotten <code>PAYRPT</code>, causing the Friday night abend.</li></ol>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Ensure the DBB metadata store is persistent and shared (for example a Db2 or file-based store on stable storage). If it is lost, the next impact build cannot see dependencies and you must run a full build.</p>\n",
    "<p class=\"co co-tip\"><b>Mainframe link.</b> DBB compiles with the same compilers and options you know from your JCL procedures (IGYCRCTL, linkage editor); you are encoding your standard compile PROC into properties files and Groovy.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is an impact build?\" A build that recompiles changed source files plus all files that depend on them, found through dependency analysis, instead of rebuilding everything.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Install IBM Z Xplore access or a vendor trial, clone zAppBuild and the sample MortgageApplication, run a full build, then change a copybook and run an impact build.</p>"
  ].join(""),
  "mins": 4
};
D.quiz.D51 = [
  ["Where does a DBB build run?", "On z/OS (USS), because compilers and datasets are there."],
  ["What problem does the metadata store solve?", "It records dependencies so changes can be traced to everything that must be rebuilt."],
  ["What does a package from DBB contain?", "The build outputs (load modules, DBRMs) plus a manifest tying them to the source commit."]
];
