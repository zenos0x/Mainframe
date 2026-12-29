// T53: Zowe CLI and VS Code
D.lessons.T53 = {
  "title": "Zowe CLI and VS Code",
  "summary": "Zowe lets you work with z/OS from a laptop: submit jobs, move datasets and edit code in VS Code instead of a green screen.",
  "lead": "Zowe lets you work with z/OS from a laptop: submit jobs, move datasets and edit code in VS Code instead of a green screen.",
  "html": [
    "<p><strong>Zowe</strong> is an open-source framework (hosted by the Open Mainframe Project). Its parts you will meet first:</p>\n",
    "<ul><li><strong>Zowe CLI:</strong> commands to work with datasets, jobs, USS files and more from your own terminal.</li><li><strong>Zowe Explorer:</strong> a VS Code extension showing datasets, USS files and jobs in a tree view, with a built-in editor.</li><li>Server-side pieces such as the API Mediation Layer, used mostly by enterprises.</li></ul>\n",
    "<h3>What you need</h3>\n",
    "<p>Network access to a z/OS system running <strong>z/OSMF</strong> (the z/OS Management Facility, which provides the REST interfaces Zowe uses), plus your user ID and password or certificate. Install steps change over time, so follow the current instructions at zowe.org.</p>\n",
    "<h3>Connecting</h3>\n",
    "<p>Create a <strong>profile</strong> that stores the host, port and credentials. Run <code>zowe config init</code> for the guided setup, or use the Explorer's \"add profile\" option.</p>\n",
    "<h3>Everyday commands</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>zowe zos-files list data-set <span class=\"s\">\"USER01.*\"</span>\nzowe zos-files list all-members <span class=\"s\">\"USER01.COBOL.SOURCE\"</span>\nzowe zos-files download data-set <span class=\"s\">\"USER01.COBOL.SOURCE(HELLO)\"</span> -f hello.cbl\nzowe zos-files upload file-to-data-set hello.cbl <span class=\"s\">\"USER01.COBOL.SOURCE(HELLO)\"</span>\nzowe zos-jobs submit data-set <span class=\"s\">\"USER01.JCL(COMPILE)\"</span>\nzowe zos-jobs list jobs\nzowe zos-jobs view all-spool-content JOB01234</code></pre></figure>\n",
    "<p>Use <code>--help</code> after any command to see its options, and <code>--rfj</code> to get machine-readable JSON.</p>\n",
    "<h3>Working in VS Code</h3>\n",
    "<p>Sign in through Zowe Explorer, open a dataset member, edit with syntax colouring (the IBM Z Open Editor extension adds COBOL and JCL support), save to write back to z/OS, and submit JCL from the context menu. Output opens as files you can search.</p>\n",
    "<h3>Why it matters</h3>\n",
    "<p>Employers increasingly expect mainframe developers to use modern editors and pipelines, and Zowe is the bridge. It also makes your work easy to put in Git.</p>\n",
    "<h3>Worked example: a one-command build script</h3>\n",
    "<p>Save this as <code>build.sh</code> (flags can differ between Zowe CLI versions, so check <code>--help</code> on yours):</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"c\">#!/bin/sh</span>\n<span class=\"c\"># upload the edited source, then compile it and show the output</span>\nzowe zos-files upload file-to-data-set hello.cbl <span class=\"s\">\"USER01.COBOL.SOURCE(HELLO)\"</span>\nzowe zos-jobs submit data-set <span class=\"s\">\"USER01.JCL(COMPILE)\"</span> --wait-for-output --view-all-spool-content</code></pre></figure>\n",
    "<p>You edit in VS Code, run the script, and read the compile listing in your terminal in seconds. It is also the starting point for a CI pipeline step.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Text encoding matters when moving data. Zowe converts text between EBCDIC and ASCII/UTF-8 for you, but binary and packed-decimal data must be transferred in binary mode.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What is Zowe?\" A short answer: an open-source framework that lets developers work with z/OS from modern tools through APIs and a CLI.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Connect Zowe CLI to your practice system, download a COBOL member, edit it locally, upload it and submit your compile job.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.T53 = [
  ["What does Zowe Explorer provide?", "A VS Code view of z/OS datasets, USS files and jobs, with editing."],
  ["What does Zowe need on the z/OS side?", "z/OSMF (or the Zowe API layer) to provide the REST interfaces."],
  ["Why use <code>--help</code>?", "To see the options for a command in your installed version."]
];
