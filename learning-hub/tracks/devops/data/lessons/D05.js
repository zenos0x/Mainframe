// D05: Users, permissions and processes
D.lessons.D05 = {
  "title": "Users, permissions and processes",
  "summary": "Who can do what on a Linux machine, and how to see and control running programs.",
  "lead": "Permission errors and runaway processes cause a large share of real incidents. Learn to read and fix both quickly.",
  "html": [
    "<h3>Users and groups</h3>\n",
    "<p>Every file and process belongs to a <strong>user</strong> and a <strong>group</strong>. Information lives in <code>/etc/passwd</code> (accounts), <code>/etc/group</code> (groups) and <code>/etc/shadow</code> (password hashes, root only).</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>whoami                      <span class=\"c\"># current user</span>\nid                          <span class=\"c\"># uid, gid and groups</span>\n<span class=\"k\">sudo</span> useradd -m -s /bin/bash deploy     <span class=\"c\"># create user with home directory</span>\n<span class=\"k\">sudo</span> passwd deploy\n<span class=\"k\">sudo</span> usermod -aG <span class=\"k\">docker</span> deploy          <span class=\"c\"># add to the docker group (-a is vital: append)</span>\n<span class=\"k\">sudo</span> userdel -r deploy</code></pre></figure>\n",
    "<p><strong>sudo</strong> lets a permitted user run a command as root. Edit its rules only with <code>visudo</code>, which checks syntax before saving.</p>\n",
    "<h3>Reading permissions</h3>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">ls</span> -l deploy.sh\n-rwxr-xr-- <span class=\"n\">1</span> alice dev <span class=\"n\">1204</span> Mar  <span class=\"n\">3</span> <span class=\"n\">10</span>:<span class=\"n\">00</span> deploy.sh</code></pre></figure>\n",
    "<p>The first character is the type (<code>-</code> file, <code>d</code> directory, <code>l</code> link). Then three triplets for <strong>owner</strong>, <strong>group</strong> and <strong>others</strong>: <code>rwx r-x r--</code>.</p>\n",
    "<div class=\"tw\"><table><thead><tr><th>Letter</th><th>Number</th><th>On a file</th><th>On a directory</th></tr></thead><tbody><tr><td>r</td><td>4</td><td>read contents</td><td>list names</td></tr><tr><td>w</td><td>2</td><td>modify</td><td>create and delete entries</td></tr><tr><td>x</td><td>1</td><td>execute</td><td>enter (cd)</td></tr></tbody></table></div>\n",
    "<p>So <code>rwxr-xr--</code> is 754: owner 7 (4+2+1), group 5 (4+1), others 4.</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">chmod</span> <span class=\"n\">754</span> deploy.sh         <span class=\"c\"># numeric form</span>\n<span class=\"k\">chmod</span> u+x,g-w deploy.sh     <span class=\"c\"># symbolic form</span>\n<span class=\"k\">chown</span> alice:dev deploy.sh   <span class=\"c\"># change owner and group</span>\n<span class=\"k\">chmod</span> -R g+rX /srv/app      <span class=\"c\"># recursive; capital X sets execute only on directories</span></code></pre></figure>\n",
    "<p>Special bits: <strong>setuid</strong> (4000, runs as file owner), <strong>setgid</strong> (2000) and the <strong>sticky bit</strong> (1000, on <code>/tmp</code>, so users delete only their own files). <code>umask</code> sets default permissions for new files (a umask of 022 gives files 644 and directories 755).</p>\n",
    "<h3>Processes</h3>\n",
    "<p>A <strong>process</strong> is a running program with a PID. Its parent is the PPID.</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">ps</span> aux                      <span class=\"c\"># all processes</span>\n<span class=\"k\">ps</span> -ef --forest             <span class=\"c\"># tree view</span>\n<span class=\"k\">top</span>                         <span class=\"c\"># live view; press M for memory sort, q to quit</span>\nhtop                        <span class=\"c\"># friendlier (install it)</span>\npgrep -fl nginx             <span class=\"c\"># find by name</span>\n<span class=\"k\">kill</span> <span class=\"n\">4321</span>                   <span class=\"c\"># polite stop (SIGTERM, 15)</span>\n<span class=\"k\">kill</span> -<span class=\"n\">9</span> <span class=\"n\">4321</span>                <span class=\"c\"># force (SIGKILL), last resort</span>\npkill -f <span class=\"s\">\"python app.py\"</span></code></pre></figure>\n",
    "<p>Common signals: SIGTERM (15) asks a program to exit cleanly; SIGKILL (9) cannot be caught; SIGHUP (1) often means \"reload config\".</p>\n",
    "<p>Foreground and background:</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code>./long.sh &amp;                 <span class=\"c\"># run in background</span>\njobs; fg %<span class=\"n\">1</span>; bg %<span class=\"n\">1</span>          <span class=\"c\"># list, bring to front, resume in background</span>\nnohup ./long.sh &gt; out.log <span class=\"n\">2</span>&gt;&amp;<span class=\"n\">1</span> &amp;   <span class=\"c\"># survive logout</span></code></pre></figure>\n",
    "<p><code>nice -n 10 cmd</code> lowers a process priority; <code>renice</code> changes it. Process states in <code>ps</code>: R running, S sleeping, D uninterruptible I/O wait, Z zombie (finished but not reaped by its parent).</p>\n",
    "<h3>Worked example: \"Permission denied\" when the app starts</h3>\n",
    "<p>Symptom: the service logs <code>open /srv/app/data/cache.db: permission denied</code>.</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">ls</span> -ld /srv/app/data /srv/app/data/cache.db\n<span class=\"k\">ps</span> -o user= -p $(pgrep -f myapp)     <span class=\"c\"># who runs the app</span></code></pre></figure>\n",
    "<p>Output shows the data directory is owned by <code>root:root</code> with mode 755 while the app runs as user <code>appsvc</code>. Fix:</p>\n",
    "<figure class=\"code\"><figcaption><span>Shell</span><button type=\"button\" class=\"copy\" data-click=\"copy\" aria-label=\"Copy code\">Copy</button></figcaption><pre><code><span class=\"k\">sudo</span> <span class=\"k\">chown</span> -R appsvc:appsvc /srv/app/data</code></pre></figure>\n",
    "<p>Then restart the service. Check both the file and every parent directory, since you need execute on each directory in the path.</p>\n",
    "<p class=\"co co-watch\"><b>Watch out.</b> Never fix permissions with <code>chmod 777</code>. It hides the real owner problem and is a security hole.</p>\n",
    "<p class=\"co co-tip\"><b>Mainframe link.</b> This is the Unix cousin of RACF: users, groups and dataset access levels (READ, UPDATE, ALTER) map loosely to rwx.</p>\n",
    "<p class=\"co co-interview\"><b>In interviews.</b> \"What does chmod 640 mean?\" Owner read and write, group read, others nothing.</p>\n",
    "<p class=\"co co-practice\"><b>Try it.</b> Create two users and a shared directory where only their group can write, using <code>chgrp</code> and the setgid bit.</p>"
  ].join(""),
  "mins": 3
};
D.quiz.D05 = [
  ["What does <code>kill -9</code> do and why avoid it first?", "It sends SIGKILL, which cannot be caught, so the program cannot clean up; try SIGTERM first."],
  ["What number is <code>rw-r--r--</code>?", "644."],
  ["What is a zombie process?", "A finished process whose parent has not yet collected its exit status."]
];
