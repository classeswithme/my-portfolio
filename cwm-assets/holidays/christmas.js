// Original festive layout. Content is supplied by the Edit Zone in index.html.
document.currentScript.holidayTitle="classeswithme — Learn Data Analytics Live";
document.currentScript.holidayHTML=[
"<!-- Christmas: shared colours and shapes for the Christmas theme (used only while it is on) -->",
"<svg class=\"xm-defs\" aria-hidden=\"true\" focusable=\"false\" style=\"position:absolute;width:0;height:0;overflow:hidden\">",
"<defs>",
" <pattern id=\"xm-candy\" width=\"12\" height=\"12\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"12\" height=\"12\" fill=\"#fff\"/><rect width=\"6\" height=\"12\" fill=\"#e3262f\"/></pattern>",
" <linearGradient id=\"xm-snowg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\".2\" style=\"stop-color:var(--xsnow,#fff)\"/><stop offset=\"1\" style=\"stop-color:var(--xsnow2,#d3e0f2)\"/></linearGradient>",
" <linearGradient id=\"xm-metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#7a5404\"/><stop offset=\".38\" stop-color=\"#f9de86\"/><stop offset=\".62\" stop-color=\"#d9a72a\"/><stop offset=\"1\" stop-color=\"#7a5404\"/></linearGradient>",
" <radialGradient id=\"xm-bR\" cx=\".36\" cy=\".3\" r=\".78\"><stop offset=\"0\" stop-color=\"#ffb8b8\"/><stop offset=\".28\" stop-color=\"#ef3a44\"/><stop offset=\".78\" stop-color=\"#a10f1c\"/><stop offset=\"1\" stop-color=\"#5c0610\"/></radialGradient>",
" <radialGradient id=\"xm-bG\" cx=\".36\" cy=\".3\" r=\".78\"><stop offset=\"0\" stop-color=\"#c2f7d8\"/><stop offset=\".28\" stop-color=\"#28ad61\"/><stop offset=\".78\" stop-color=\"#0b5a31\"/><stop offset=\"1\" stop-color=\"#04331b\"/></radialGradient>",
" <radialGradient id=\"xm-bB\" cx=\".36\" cy=\".3\" r=\".78\"><stop offset=\"0\" stop-color=\"#cfe7ff\"/><stop offset=\".28\" stop-color=\"#3a8ff0\"/><stop offset=\".78\" stop-color=\"#143f90\"/><stop offset=\"1\" stop-color=\"#0a2352\"/></radialGradient>",
" <radialGradient id=\"xm-bY\" cx=\".36\" cy=\".3\" r=\".78\"><stop offset=\"0\" stop-color=\"#fff8d2\"/><stop offset=\".28\" stop-color=\"#f5c73d\"/><stop offset=\".78\" stop-color=\"#b07a06\"/><stop offset=\"1\" stop-color=\"#674300\"/></radialGradient>",
" <linearGradient id=\"xm-hatR\" x1=\"0\" y1=\"0\" x2=\".8\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ff5e5e\"/><stop offset=\".55\" stop-color=\"#d4182a\"/><stop offset=\"1\" stop-color=\"#8d0a16\"/></linearGradient>",
" <linearGradient id=\"xm-fur\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#d6e0ee\"/></linearGradient>",
" <linearGradient id=\"xm-bowg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffeaa0\"/><stop offset=\".5\" stop-color=\"#f1bb2c\"/><stop offset=\"1\" stop-color=\"#a46f07\"/></linearGradient>",
" <radialGradient id=\"xm-sball\" cx=\".38\" cy=\".32\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\".62\" stop-color=\"#eef4fd\"/><stop offset=\"1\" stop-color=\"#c3d3ec\"/></radialGradient>",
" <symbol id=\"xm-flake\" viewBox=\"-12 -12 24 24\"><g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" fill=\"none\"><path id=\"xm-arm\" d=\"M0 0V-10.5M0-6l-3.2-3.2M0-6l3.2-3.2\"/><use href=\"#xm-arm\" transform=\"rotate(60)\"/><use href=\"#xm-arm\" transform=\"rotate(120)\"/><use href=\"#xm-arm\" transform=\"rotate(180)\"/><use href=\"#xm-arm\" transform=\"rotate(240)\"/><use href=\"#xm-arm\" transform=\"rotate(300)\"/></g></symbol>",
" <g id=\"xm-hatg\">",
"  <path d=\"M7 42C7.5 26 15.5 11 30 7.5C42.5 4.6 52.6 11.6 57 26.5C53.4 22.6 48.6 20.8 44.6 22.6C40.6 24.6 42.6 33.6 49.6 42Z\" fill=\"url(#xm-hatR)\"/>",
"  <path d=\"M44.6 22.6C40.6 24.6 42.6 33.6 49.6 42H43.2C38.6 34 38.8 25.8 44.6 22.6Z\" fill=\"rgba(70,0,10,.22)\"/>",
"  <path d=\"M13.5 37C14.5 26 20.5 15.5 30 11.6\" fill=\"none\" stroke=\"rgba(255,255,255,.3)\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>",
"  <rect x=\"2.5\" y=\"37\" width=\"52\" height=\"14\" rx=\"7\" fill=\"url(#xm-fur)\"/>",
"  <path d=\"M7 41.6c2.8-2.2 5.6-2.2 8.4 0s5.6 2.2 8.4 0 5.6-2.2 8.4 0 5.6 2.2 8.4 0 5.6-2.2 8.4 0\" fill=\"none\" stroke=\"rgba(160,180,212,.6)\" stroke-width=\"1.2\"/>",
"  <circle cx=\"57\" cy=\"29.6\" r=\"6.4\" fill=\"url(#xm-fur)\"/>",
"  <circle cx=\"55.2\" cy=\"27.6\" r=\"2.1\" fill=\"#fff\"/>",
" </g>",
" <g id=\"xm-snowbody\">",
"  <ellipse rx=\"15\" ry=\"2.6\" fill=\"rgba(80,110,160,.28)\"/>",
"  <circle cy=\"-13\" r=\"13\" fill=\"url(#xm-sball)\"/>",
"  <circle cy=\"-32\" r=\"9.6\" fill=\"url(#xm-sball)\"/>",
"  <circle cy=\"-47\" r=\"7.6\" fill=\"url(#xm-sball)\"/>",
"  <rect x=\"-9.2\" y=\"-55.6\" width=\"18.4\" height=\"2.6\" rx=\"1.2\" fill=\"#1d1d28\"/>",
"  <rect x=\"-6.2\" y=\"-66\" width=\"12.4\" height=\"11\" rx=\"1.4\" fill=\"#1d1d28\"/>",
"  <rect x=\"-6.2\" y=\"-58.6\" width=\"12.4\" height=\"2.2\" fill=\"#d3232b\"/>",
"  <circle cx=\"-2.6\" cy=\"-48.6\" r=\"1\" fill=\"#1d1d28\"/><circle cx=\"2.6\" cy=\"-48.6\" r=\"1\" fill=\"#1d1d28\"/>",
"  <path d=\"M0-46.4l7.6 1.7-7.6 1.3z\" fill=\"#f08a24\"/>",
"  <g fill=\"#1d1d28\"><circle cx=\"-3.2\" cy=\"-43.4\" r=\".6\"/><circle cx=\"-1.1\" cy=\"-42.5\" r=\".6\"/><circle cx=\"1.1\" cy=\"-42.5\" r=\".6\"/><circle cx=\"3.2\" cy=\"-43.4\" r=\".6\"/><circle cy=\"-34.5\" r=\"1.1\"/><circle cy=\"-30\" r=\"1.1\"/><circle cy=\"-25.5\" r=\"1.1\"/></g>",
"  <path d=\"M-8.2-40.6q8.2 3.8 16.4 0l.5 3.3q-8.7 4-17.4 0z\" fill=\"#d3232b\"/>",
"  <path d=\"M3.6-38.4l3.8 9.2-3.1 1-3.4-8.6z\" fill=\"#b5121f\"/>",
" </g>",
" <g id=\"xm-pine\">",
"  <rect x=\"-3.5\" y=\"-11\" width=\"7\" height=\"11\" fill=\"#3b2414\"/>",
"  <path d=\"M0-102-9.5-80H-4L-16.5-58H-8L-23-34H-11L-28-10H28L11-34H23L8-58H16.5L4-80H9.5Z\" fill=\"#0c3a29\"/>",
"  <path d=\"M0-101.5-9.5-80M0-101.5 9.5-80M-4-80-16.5-58M4-80 16.5-58M-8-58-23-34M8-58 23-34M-11-34-28-10M11-34 28-10\" fill=\"none\" stroke=\"#eef5ff\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-dasharray=\"10 5\"/>",
" </g>",
"</defs>",
"</svg>",
"",
"<div id=\"loader\" hidden></div>",
"<noscript><p style=\"position:relative;z-index:60;padding:1rem;background:#0c1c44;color:white\">Enable JavaScript to load videos, membership previews and class times.</p></noscript>",
"<div class=\"sky\" aria-hidden=\"true\"><div class=\"neb\"></div><canvas id=\"stars\"></canvas></div>",
"<canvas class=\"xm\" id=\"xmFront\" aria-hidden=\"true\"></canvas>",
"<div class=\"margin\" aria-hidden=\"true\"><i id=\"prog\"></i></div>",
"",
"<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">",
" <defs>",
" <clipPath id=\"glassEdge\" clipPathUnits=\"objectBoundingBox\">",
" <path d=\"M.503 .009 C.72 .009 .894 .18 .894 .398 Q.894 .55 .786 .656 Q.802 .67 .791 .689 Q.798 .698 .781 .712 L.825 .81 Q.844 .846 .83 .864 Q.852 .875 .847 .893 C.876 1.014 .122 1.014 .148 .892 Q.146 .873 .163 .862 Q.15 .838 .187 .76 L.214 .713 Q.2 .7 .206 .689 Q.192 .671 .208 .656 Q.102 .541 .102 .398 C.102 .18 .28 .009 .503 .009Z\"/>",
" </clipPath>",
" <linearGradient id=\"iceblue\" x2=\".86\" y2=\"1\"><stop stop-color=\"#b2f8ff\"/><stop offset=\".44\" stop-color=\"#4db5ff\"/><stop offset=\"1\" stop-color=\"#3053d9\"/></linearGradient>",
" <linearGradient id=\"barmelt\" x2=\".86\" y2=\"1\"><stop stop-color=\"#fff5ad\"/><stop offset=\"1\" stop-color=\"#ffb10b\"/></linearGradient>",
" <symbol id=\"radio\" viewBox=\"0 0 24 24\"><g stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M5 4Q-3 12 5 20M19 4Q27 12 19 20M8.4 7Q3.5 12 8.4 17M15.6 7Q20.5 12 15.6 17\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/></g></symbol>",
" <symbol id=\"yout\" viewBox=\"0 0 28 22\"><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M4 2Q14 .9 24 2Q27 2.5 27 6Q28 11 27 16Q26.8 19.5 24 20Q14 21 4 20Q1 20 1 16Q0 11 1 6Q1 2.5 4 2M11 6.7V15.3L18.5 11Z\"/></symbol>",
" <symbol id=\"folder\" viewBox=\"0 0 24 24\"><path d=\"M2 18V6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2ZM3 10h18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linejoin=\"round\"/></symbol>",
" <symbol id=\"snow-star\" viewBox=\"0 0 32 32\">",
" <g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.85\" stroke-linejoin=\"round\" stroke-linecap=\"round\">",
" <path id=\"six\" d=\"M16 1V31M12 4L16 8 20 4M12 28L16 24 20 28\"/><use href=\"#six\" transform=\"rotate(60 16 16)\"/><use href=\"#six\" transform=\"rotate(120 16 16)\"/><path d=\"M16 11L20.33 13.5v5L16 21l-4.33-2.5v-5Z\"/></g>",
" </symbol>",
" <symbol id=\"controller\" viewBox=\"0 0 28 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M10 5h8q5-2 6.5 4l1.7 8c.4 3.3-2.7 4.3-4.8 2.3L18 16h-8l-3.4 3.3c-2.1 2-5.2 1-4.8-2.3l1.7-8Q5 3 10 5Z\"/><path d=\"M6.7 10.7h4.6M9 8.4V13m9-1.4h.25M21 9h.25\"/></g></symbol>",
" <symbol id=\"playMark\" viewBox=\"0 0 24 24\"><path d=\"M6 5.1q0-2.2 2-1.2l12 7q1.6 1.1 0 2.2l-12 7Q6 21.1 6 19Z\" fill=\"currentColor\"/></symbol>",
" <symbol id=\"shine\" viewBox=\"0 0 24 24\"><path d=\"M9.8 4C11 11 12 12 18 13.5Q11 15 9.8 23Q8.5 15 1 13.5C7 12 8 11 9.8 4M18 0Q18.3 5 23 6Q18.3 7 18 12Q17.3 7 13 6Q17.3 5 18 0Z\" fill=\"currentColor\"/></symbol>",
" </defs></svg>",
"<a href=\"#today\" target=\"_self\" class=\"skip\">Skip to lessons</a>",
"<header class=\"nav\"><div class=\"wrap navin\">",
"  <a class=\"logo\" href=\"#home\" target=\"_self\"><span class=\"mark\">",
"    <svg viewBox=\"0 0 44 44\" aria-hidden=\"true\"><g fill=\"url(#iceblue)\"><rect x=\"2\" y=\"22\" width=\"10\" height=\"18\" rx=\"3\"/><rect x=\"16\" y=\"12\" width=\"10\" height=\"28\" rx=\"3\"/><rect x=\"30\" y=\"2\" width=\"10\" height=\"38\" rx=\"3\"/></g></svg>",
"    <span class=\"xm xm-hat\" aria-hidden=\"true\"><svg viewBox=\"0 0 64 54\"><use href=\"#xm-hatg\"/></svg></span></span><span>classeswith<span>me</span></span></a>",
"  <nav class=\"links\" id=\"links\" aria-label=\"Sections\">",
"    <a target=\"_self\" class=\"smallnav\" href=\"#lab\">Games</a><a target=\"_self\" class=\"smallnav\" href=\"#stack\">Tools &amp; maths</a>",
"    <a target=\"_self\" href=\"#today\">Today</a><a target=\"_self\" href=\"#projects\">Projects</a><a target=\"_self\" href=\"#case-studies\">Case studies</a><a target=\"_self\" href=\"#courses\">Courses</a><a target=\"_self\" href=\"#videos\">365</a><a target=\"_self\" href=\"#membership\">Membership</a><a target=\"_self\" href=\"#live\" class=\"navlive\">Live</a>",
"    <a target=\"_self\" class=\"smallnav\" href=\"#upcoming\">Upcoming</a>",
"  </nav>",
"  <div class=\"controls\">",
"    <button class=\"ibtn\" id=\"theme\" aria-label=\"Switch colour theme\">",
"    <svg class=\"i-moon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z\"/></svg>",
"    <svg class=\"i-sun\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6\"/></svg>",
"  </button>",
"",
"  <a class=\"ytbutton\" data-link=\"youtube\" aria-label=\"Open classeswithme on YouTube\"><svg aria-hidden=\"true\"><use href=\"#yout\"/></svg><span>YouTube</span></a>",
"    <button class=\"ibtn\" id=\"menu\" aria-label=\"Open menu\" aria-expanded=\"false\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 7h16M4 12h16M4 17h16\"/></svg></button>",
"",
"  </div>",
"</div></header>",
"<main>",
"<section class=\"hero\" id=\"home\">",
"  <div class=\"scenery\" aria-hidden=\"true\"></div>",
"  <canvas id=\"flakes\" aria-hidden=\"true\"></canvas>",
"  <div class=\"wrap mast\">",
"    <div class=\"copy\">",
"      <div class=\"eyeline\"><svg><use href=\"#snow-star\"/></svg><span id=\"occasion\">Christmas Edition</span></div>",
"      <h1>Learn data<br><span>analytics<span class=\"enddot\">.</span><svg viewBox=\"0 0 450 25\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path d=\"M4 21C69 2 269 -6 441 13Q449 15 444 17C302 8 181 9 31 22Q-5 27 4 21\" fill=\"#ffcf66\"/></svg></span></h1>",
"      <p id=\"mission\">Build real projects in SQL, Python, Power BI and Excel. Learn the maths behind them in daily live classes.</p>",
"      <div class=\"actions\">",
"        <a class=\"heroBtn primary\" href=\"#projects\" target=\"_self\"><svg><use href=\"#folder\"/></svg>Explore projects</a>",
"        <a class=\"heroBtn stream\" href=\"#live\" target=\"_self\"><svg><use href=\"#radio\"/></svg>Watch live</a>",
"      </div>",
"    </div>",
"    <div class=\"scene\" id=\"stage\">",
"      <div class=\"azure\"></div>",
"      <canvas id=\"orbits3\" aria-hidden=\"true\"></canvas>",
"      <div class=\"rest\"></div>",
"      <button id=\"glass\" aria-label=\"Shake the snow globe\" title=\"Shake the snow globe\">",
"        <span id=\"souvenir\"><img alt=\"A Christmas tree, a snowman and a glowing cabin inside a glass snow globe\" class=\"bauble\" src=\"./cwm-assets/holidays/christmas-hero.webp\"><canvas id=\"snowglobe\"></canvas><span class=\"glint\"></span></span>",
"      </button>",
"      <a class=\"gem sql\" title=\"SQL\" href=\"#tool-sql\" aria-label=\"Explore SQL\" target=\"_self\">",
"       <span class=\"gemin\"><svg viewBox=\"0 0 78 82\" fill=\"url(#iceblue)\" aria-hidden=\"true\">",
"       <g stroke=\"#b7efff\" stroke-width=\"1.5\"><path d=\"M7 48v17c2 17 62 17 64 0V48Z\"/><path d=\"M7 31v15c1 17 62 17 64 0V31Z\"/><path d=\"M7 15v13c1 16 63 16 64 0V15Z\"/><ellipse cx=\"39\" cy=\"15\" rx=\"32\" ry=\"11\" fill=\"#9ce4ff\"/></g>",
"       <rect x=\"1\" y=\"30\" width=\"76\" height=\"37\" rx=\"10\" fill=\"#0a4ea7\" stroke=\"#8edcff\" stroke-width=\"1.8\"/><text x=\"39\" y=\"57\" fill=\"white\" font-family=\"Jakarta,sans-serif\" font-weight=\"800\" font-size=\"23.5\" text-anchor=\"middle\">SQL</text></svg></span>",
"      </a>",
"      <a class=\"gem py\" title=\"Python\" href=\"#tool-py\" aria-label=\"Explore Python\" target=\"_self\"><span class=\"gemin\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 110 110\" width=\"1em\" height=\"1em\" style=\"vertical-align: -0.125em;\"><path fill=\"#3776AB\" d=\"M54.9 4.5c-24.8 0-23.3 10.7-23.3 10.7l.1 11.1h23.7v3.3H22.2S6 27.8 6 53.3s14.1 24.6 14.1 24.6h8.4V66.1s-.5-14.1 13.9-14.1h23.9s13.4.2 13.4-13V17.4S81.7 4.5 54.9 4.5zm-13.2 7.6c2.4 0 4.3 1.9 4.3 4.3s-1.9 4.3-4.3 4.3-4.3-1.9-4.3-4.3 1.9-4.3 4.3-4.3z\"/><path fill=\"#FFD43B\" d=\"M55.6 105.5c24.8 0 23.3-10.7 23.3-10.7l-.1-11.1H55.1v-3.3h33.2s16.2 1.8 16.2-23.7-14.1-24.6-14.1-24.6h-8.4v11.8s.5 14.1-13.9 14.1H44.2s-13.4-.2-13.4 13v21.6s-2 12.9 24.8 12.9zm13.2-7.6c-2.4 0-4.3-1.9-4.3-4.3s1.9-4.3 4.3-4.3 4.3 1.9 4.3 4.3-1.9 4.3-4.3 4.3z\"/></svg></span></a>",
"      <a class=\"gem xl\" title=\"Excel\" href=\"#tool-xl\" aria-label=\"Explore Excel\" target=\"_self\"><span class=\"gemin\">",
"        <svg viewBox=\"0 0 88 80\" aria-hidden=\"true\"><rect x=\"23\" y=\"3\" width=\"62\" height=\"74\" fill=\"#117044\" rx=\"6\"/><path d=\"M23 10Q23 3 29 3H79Q85 3 85 9V41H23\" fill=\"#42e18a\"/><path d=\"M54 3v74H28q-5 0-5-5V8q0-5 5-5Z\" fill=\"#003e25\" opacity=\".45\"/><path fill=\"#108450\" d=\"M54 22h31v19H54Z\"/><rect x=\"2\" y=\"16\" width=\"49\" height=\"49\" fill=\"#007643\" stroke=\"#62d39c\" rx=\"6\"/><path d=\"M14 26h8l5 10 6-10h7L31 40l9 15h-8l-5-10-6 10h-8l10-15Z\" fill=\"#fff\"/></svg>",
"      </span></a>",
"      <a class=\"gem bi\" title=\"Power BI\" href=\"#tool-bi\" aria-label=\"Explore Power BI\" target=\"_self\"><span class=\"gemin\">",
"        <svg viewBox=\"0 0 82 82\" aria-hidden=\"true\"><rect x=\"46\" y=\"3\" width=\"29\" height=\"76\" fill=\"#e49100\" rx=\"5\"/><rect x=\"26\" y=\"19\" width=\"28\" height=\"60\" fill=\"#ffc32b\" rx=\"5\"/><rect x=\"6\" y=\"38\" width=\"28\" height=\"41\" fill=\"url(#barmelt)\" rx=\"5\"/><path d=\"M11 40h17M32 21h15M51 5h18\" stroke=\"#fff8cd\" opacity=\".84\" stroke-linecap=\"round\" stroke-width=\"2.2\"/></svg>",
"      </span></a>",
"    </div>",
"  </div>",
"</section>",
"",
"<!-- Practice, the new project and the tool demos follow the opening scene. -->",
"<section id=\"lab\"><div class=\"wrap\">",
"  <div class=\"todaybar\"><a class=\"status\" id=\"status\" href=\"#live\" target=\"_self\"><i class=\"dot\"></i><span id=\"statusTxt\">Streaming daily</span></a><div class=\"datebox\"><span id=\"datestamp\" aria-hidden=\"true\"></span></div></div>",
"<div class=\"arcHeading\">",
"    <h2><svg aria-hidden=\"true\"><use href=\"#controller\"/></svg>Space arcade</h2>",
"    <div class=\"courseProgress\">",
"      <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 3h10v6a5 5 0 0 1-10 0V3Zm0 2H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5m-4 2v4m-5 3h10l-2-3H9Z\"/></svg>",
"      <span id=\"totalDone\"></span><progress id=\"earned\" aria-label=\"Coding questions completed\"></progress>",
"    </div>",
"  </div>",
"  <div class=\"arcDeck\">",
"    <button class=\"station\" data-game=\"sql\">",
"      <span class=\"gamephoto\"></span>",
"      <span class=\"gameinfo\"><strong>SQL Simulator</strong><span id=\"sqlCount\"></span><i><svg aria-hidden=\"true\"><use href=\"#playMark\"/></svg></i></span>",
"    </button>",
"    <button class=\"station\" data-game=\"py\">",
"      <span class=\"gamephoto\"></span>",
"      <span class=\"gameinfo\"><strong>Python Simulator</strong><span id=\"pyCount\"></span><i><svg aria-hidden=\"true\"><use href=\"#playMark\"/></svg></i></span>",
"    </button>",
"    <button class=\"station\" data-game=\"pairs\">",
"      <span class=\"gamephoto\"></span>",
"      <span class=\"gameinfo\"><strong>Orbit Match</strong><span>Match coding pairs</span><i><svg aria-hidden=\"true\"><use href=\"#playMark\"/></svg></i></span>",
"    </button>",
"    <button class=\"station\" data-game=\"meteors\">",
"      <span class=\"gamephoto\"></span>",
"      <span class=\"gameinfo\"><strong>Meteor Maths</strong><span>Defend your ship</span><i><svg aria-hidden=\"true\"><use href=\"#playMark\"/></svg></i></span>",
"    </button>",
"  </div>",
"  <div class=\"oldLabBar\">",
"    <button type=\"button\" id=\"classic\" aria-expanded=\"false\" aria-controls=\"classicLab\">Rocket Glider &amp; practice lab <svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M5 8l5 5 5-5\"/></svg></button>",
"</div>",
"<div class=\"labgrid\" id=\"classicLab\" hidden>      <div class=\"card query h-query\">",
"        <div class=\"cap\"><span>classeswithme.sql</span><span>Query 1.1</span></div>",
"        <div class=\"bd\"><div class=\"term\" id=\"typed\"></div>",
"          <div id=\"res\">",
"            <div class=\"rrow\"><span>SQL</span><i><b data-w=\"92\"></b></i><span>92</span></div>",
"            <div class=\"rrow\"><span>Python</span><i><b data-w=\"85\"></b></i><span>85</span></div>",
"            <div class=\"rrow\"><span>Power BI</span><i><b data-w=\"78\"></b></i><span>78</span></div>",
"            <div class=\"rrow\"><span>Excel</span><i><b data-w=\"70\"></b></i><span>70</span></div>",
"          </div>",
"        </div>",
"      </div>",
"<div class=\"card scatter\"><div class=\"cap\">Fit a line to the stars</div><div class=\"plotbox\"><svg id=\"plot\" aria-hidden=\"true\"></svg>        <div class=\"plotpad\" id=\"pad\">",
"          <span class=\"ax ay\">y</span><span class=\"ax axx\">x</span><div class=\"fitout\" id=\"fitout\" aria-hidden=\"true\"></div><span class=\"xm xm-snowman\" aria-hidden=\"true\"><svg viewBox=\"-22 -68 44 72\"><use href=\"#xm-snowbody\"/><path d=\"M-8.6-33-19.5-40.5M-15.8-38-18-43.6M8.6-33 19.5-41M16-38.6 20.4-43.8\" stroke=\"#5a3a1e\" stroke-width=\"1.7\" stroke-linecap=\"round\" fill=\"none\"/></svg></span>",
"        </div>",
"</div>",
"<p class=\"plothint\">Tap the graph to place stars and fit a line. <button id=\"plotClear\" hidden>Reset</button></p></div>      <div class=\"card game h-game\">",
"        <div class=\"cap\"><span>Rocket Glider 1.1</span><span id=\"score\">Score 0</span></div>",
"        <div class=\"bd\">",
"          <div class=\"gw\"><canvas id=\"life\" width=\"200\" height=\"100\" tabindex=\"0\" aria-label=\"Rocket Glider game. Tap, or press Space, to fly.\"></canvas>",
"            <div id=\"qz\"><div class=\"qt\" id=\"qt\"></div><div class=\"qq\" id=\"qq\"></div><div class=\"qo\" id=\"qo\"></div><div class=\"qf\" id=\"qf\"></div></div></div>",
"          <p id=\"hint\">Tap to launch. Collect SQL, PY, XL, BI and ∑. Hit an error and you get a quiz. 3 lives.</p>",
"          <div id=\"slots\"></div>",
"        </div>",
"      </div>",
"</div>",
"  <div class=\"upbar\"><div>        <a class=\"newnote\" target=\"_self\" href=\"#projects\" data-draw><b>New<svg class=\"ink\" viewBox=\"0 0 120 60\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path pathLength=\"1\" d=\"M62 6C96 3 116 16 114 31C112 48 84 56 56 55C26 54 5 44 6 28C7 13 36 5 72 8\"/></svg></b><span><u id=\"newTitle\">Excel Visualization Project</u> just dropped</span></a>",
"</div>        <div class=\"timer\">",
"          <div><small>Next project drops in</small><div class=\"clock\" id=\"clock\">--d --:--:--</div></div>",
"          <div class=\"meta\"><small>Upload timer, 1st of every month</small><small id=\"date\"></small></div>",
"        </div>",
"</div>",
"</div></section>",
"",
"<div class=\"ribbons\" aria-hidden=\"true\"><div class=\"rb b\"><div class=\"tr\" id=\"tk2\"></div></div><div class=\"rb a\"><div class=\"tr\" id=\"tk\"></div></div></div>",
"",
"<!-- ============================ THE STACK ============================ -->",
"<section id=\"stack\"><div class=\"wrap\">",
"  <h2>Four tools. One core skill.</h2>",
"  <p class=\"lead\">Explore a query, a dataframe, a dashboard and a spreadsheet. Each one uses maths to answer a question.</p>",
"  <div class=\"sk\">",
"    <div class=\"t core\">",
"      <div class=\"cl\"><span class=\"tagc\">the core skill</span><h3>Maths</h3><p>The thinking behind every query, chart and model: knowing what the numbers actually mean.</p><div class=\"ch\"><span>Statistics</span><span>Probability</span><span>Linear Algebra</span><span>Calculus</span></div></div>",
"      <div class=\"viz\"><canvas id=\"bell\" aria-hidden=\"true\"></canvas><div class=\"eq\">x̄ = <i>Σx</i> / n<br>σ = √( <i>Σ(x − x̄)²</i> / n )<br>P(A|B) = <i>P(B|A)·P(A)</i> / P(B)<br>ŷ = β₀ + <i>β₁x</i> + ε</div></div>",
"    </div>",
"    <div id=\"tool-sql\" class=\"t\" style=\"--c:var(--sql)\"><div class=\"top\"><div class=\"ic2\">⌕</div><span class=\"ext\">.sql</span></div><h3>SQL</h3><p>Ask any question of a database and get a clean answer back.</p><div class=\"demo\"><span class=\"k\">SELECT</span> region, <span class=\"k\">SUM</span>(sales)<br><span class=\"k\">FROM</span> orders<br><span class=\"k\">GROUP BY</span> region <span class=\"m\">-- 4 rows</span></div><div class=\"ch\"><span>Joins</span><span>CTEs</span><span>Window fns</span></div></div>",
"    <div id=\"tool-py\" class=\"t\" style=\"--c:var(--py)\"><div class=\"top\"><div class=\"ic2\">λ</div><span class=\"ext\">.py</span></div><h3>Python</h3><p>Clean, explore and model data at any scale.</p><div class=\"demo\"><span class=\"m\">&gt;&gt;&gt;</span> df[<span class=\"k\">\"sales\"</span>].plot()<svg class=\"spark\" viewBox=\"0 0 200 40\" width=\"100%\" height=\"38\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path class=\"ar\" d=\"M0 32 L25 26 L50 29 L75 18 L100 22 L125 12 L150 15 L175 6 L200 9 L200 40 L0 40Z\"/><path d=\"M0 32 L25 26 L50 29 L75 18 L100 22 L125 12 L150 15 L175 6 L200 9\"/></svg></div><div class=\"ch\"><span>pandas</span><span>Viz</span><span>ML</span></div></div>",
"    <div id=\"tool-bi\" class=\"t\" style=\"--c:var(--bi)\"><div class=\"top\"><div class=\"ic2\">▥</div><span class=\"ext\">.pbix</span></div><h3>Power BI</h3><p>Turn models into interactive dashboards people use.</p><div class=\"demo\"><div class=\"bars\"><i style=\"height:45%\"></i><i style=\"height:70%;animation-delay:.3s\"></i><i style=\"height:55%;animation-delay:.6s\"></i><i style=\"height:90%;animation-delay:.9s\"></i><i style=\"height:65%;animation-delay:1.2s\"></i><i style=\"height:100%;animation-delay:1.5s\"></i></div></div><div class=\"ch\"><span>DAX</span><span>Modeling</span><span>Reports</span></div></div>",
"    <div id=\"tool-xl\" class=\"t\" style=\"--c:var(--xl)\"><div class=\"top\"><div class=\"ic2\">⊞</div><span class=\"ext\">.xlsx</span></div><h3>Excel</h3><p>The fastest way to prototype an analysis.</p><div class=\"demo\" style=\"padding:.5rem\"><div class=\"sample-sheet\"><b class=\"h\"></b><b class=\"h\">A</b><b class=\"h\">B</b><b class=\"h\">C</b><b class=\"h\">1</b><b>120</b><b>340</b><b>95</b><b class=\"h\">2</b><b>210</b><b>180</b><b>60</b><b class=\"h\">3</b><b>330</b><b class=\"s\">=SUM()</b><b>155</b></div></div><div class=\"ch\"><span>Pivots</span><span>XLOOKUP</span><span>Dashboards</span></div></div>",
"  </div>",
"  <div class=\"xm math-tree\" id=\"tree-lesson\"><div class=\"wrap\"><div class=\"orbit-wrap\"><canvas class=\"xm\" id=\"xmTree\" aria-hidden=\"true\"></canvas></div><div class=\"equation\"><h3>A Christmas tree in 3D</h3><p>Wind a line around a cone. Each turn gets wider as you move down the tree. Tap the star to light up the helix.</p><code>r = R · t &nbsp; &nbsp; θ = 14π · t</code></div></div></div>",
"  <p class=\"b64\" id=\"b64\">[b.64] </p>",
"</div></section>",
"",
"<!-- totals (the first three numbers count the lists in the EDIT ZONE) -->",
"<section class=\"totals\"><div class=\"wrap\"><div class=\"big\" id=\"big\"></div></div></section>",
"",
"<section id=\"today\"><div class=\"wrap\">",
"  <div class=\"feat\" id=\"feat\"></div>",
"</div></section>",
"<!-- ============================ PROJECTS ============================ -->",
"<section id=\"projects\"><div class=\"wrap\">",
"  <h2>Free project playlists</h2>",
"  <p class=\"lead\" id=\"projLead\">Hands-on builds across SQL, Python, Power BI and Excel — real datasets, real dashboards.</p>",
"  <div class=\"card rs\">",
"    <div class=\"rs-q\"><span><b>SELECT</b> * <b>FROM</b> projects <b>ORDER BY</b> released <b>DESC</b>;</span><span id=\"projRows\"></span></div>",
"    <div id=\"pg\"></div>",
"  </div>",
"</div></section>",
"",
"<section id=\"case-studies\"><div class=\"wrap\">",
"  <h2>Case studies</h2>",
"  <p class=\"lead\">Work through each business question from the first query to the final result.</p>",
"  <div class=\"cgrid\" id=\"cg\"></div>",
"</div></section>",
"",
"<section id=\"courses\"><div class=\"wrap\">",
"  <h2>Full-length courses</h2>",
"  <p class=\"lead\" id=\"courseLead\">Deep, structured playlists from first query to production-ready skills.</p>",
"  <div class=\"kgrid\" id=\"kg\"></div>",
"</div></section>",
"",
"<!-- ============================ 365 ============================ -->",
"<section id=\"videos\"><div class=\"wrap\">",
"  <h2>One video, every day, for a year.</h2>",
"  <p class=\"lead\">A running log of daily uploads on SQL, Python and maths for data analytics.</p>",
"  <div id=\"hm\" aria-hidden=\"true\"></div>",
"  <div class=\"count\" data-draw>",
"    <span class=\"n\"><span id=\"hmc\">0</span>+<svg class=\"ink\" viewBox=\"0 0 200 20\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path pathLength=\"1\" d=\"M4 9C40 4 70 14 104 8S170 5 196 11\"/></svg></span>",
"    <span class=\"l\">videos uploaded</span>",
"    <a class=\"btn p\" data-link=\"daily365\" href=\"https://www.youtube.com/playlist?list=PLjx_MccGVovxBinDN-JQAE3XUHfpYqr0V\">Watch the playlist</a>",
"  </div>",
"</div></section>",
"",
"<section id=\"membership\"><div class=\"wrap\">",
"  <div class=\"eyeline\"><svg><use href=\"#shine\"/></svg>Channel membership</div>",
"  <h2>Member projects</h2>",
"  <p class=\"lead\">Hover over a price or tap it to see the videos. Each one opens on YouTube, where you can watch with your membership.</p>",
"  <div class=\"plans\">",
"    <article class=\"card plan\" data-color=\"mint\">",
"      <div class=\"parcel\" aria-hidden=\"true\"></div><h3>Starter</h3>",
"      <p>Start with the free projects and follow along at your own pace.</p>",
"      <div class=\"freeband\"><div class=\"price\">Free</div><a href=\"#projects\" target=\"_self\">Browse free projects</a></div>",
"      <ul><li>All free projects</li><li>Community support</li><li>Basic source code</li><li>Weekly updates</li></ul>",
"      <a class=\"btn\" data-link=\"youtube\">Get started on YouTube</a>",
"    </article>",
"    <article class=\"card plan\" data-plan=\"0\" data-color=\"ruby\">",
"      <div class=\"parcel\" aria-hidden=\"true\"></div><h3>Freshers Projects</h3>",
"      <p>All member projects released through 31 December 2026.</p>",
"      <button type=\"button\" class=\"reveal\" aria-haspopup=\"dialog\" aria-controls=\"library\"><span class=\"price\" id=\"price\"></span><span class=\"viewcta\"><svg><use href=\"#shine\"/></svg><span></span></span></button>",
"      <ul><li>Everything in Starter</li><li>Beginner to advanced projects</li><li>AI project source files</li><li>Step-by-step tutorials</li><li>Priority support and downloads</li><li>FAANG interview case studies</li></ul>",
"      <a class=\"btn\" data-link=\"join\">Join on YouTube</a>",
"    </article>",
"    <article class=\"card plan\" data-plan=\"1\" data-color=\"gold\">",
"      <div class=\"parcel\" aria-hidden=\"true\"></div><h3>AI Projects + Case Study</h3>",
"      <p class=\"releaseNote\">",
"        <svg viewBox=\"0 0 26 26\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"5\" width=\"21\" height=\"18.5\" rx=\"4\"/><path d=\"M8 2v6M18 2v6M3 11h20M9.5 17l2.4 2.5 4.9-5\"/></svg>",
"        <span><strong id=\"fromJanuary\">From January 2027</strong><span class=\"copyLine\" id=\"memberMessage\">All new videos will be added to this membership.</span></span>",
"      </p>",
"      <button type=\"button\" class=\"reveal\" aria-haspopup=\"dialog\" aria-controls=\"library\"><span class=\"price\" id=\"price2\"></span><span class=\"viewcta\"><svg><use href=\"#shine\"/></svg><span></span></span></button>",
"      <ul><li>Everything in Freshers Projects</li><li>New AI projects and real case studies every month in 2027</li><li>Starting in January with the NYC Taxi project in Excel, Python, SQL, JEV AI and Power BI</li></ul>",
"      <a class=\"btn\" data-link=\"join\">Join on YouTube</a>",
"    </article>",
"  </div>",
"  <!-- The globe. Its settings are under \"globe\" in # 5 of the EDIT ZONE. Every line goes from home to a country where YouTube sells memberships. -->",
"  <div class=\"card reach\" id=\"reach\">",
"    <div class=\"rs-q\"><span><b>SELECT</b> country <b>FROM</b> youtube <b>WHERE</b> membership = 'open';</span><span id=\"reachRows\"></span></div>",
"    <div class=\"reach-bd\">",
"      <div class=\"reach-tx\">",
"        <span class=\"tagc\" id=\"reachFrom\">taught from Chhattisgarh, India</span>",
"        <h3>Taught from one room. Open to the world.</h3>",
"        <p>Every line on the globe runs from <span id=\"reachHome\">Chhattisgarh, India</span> to a country where you can join the membership on YouTube.</p>",
"        <div class=\"reach-n\" id=\"reachN\"></div>",
"        <p class=\"reach-hint\">Tap the globe to bring it up close, then drag to spin it.</p>",
"      </div>",
"      <button class=\"globe-btn\" id=\"globeBtn\" aria-label=\"Open the globe. It shows the countries where the membership can be bought.\"><canvas id=\"globe\"></canvas><span class=\"open\" aria-hidden=\"true\">tap to open</span></button>",
"    </div>",
"  </div>",
"</div></section>",
"",
"<!-- ============================ LIVE ============================ -->",
"<!-- The two stream links come from # 3 of the EDIT ZONE at the top of this file -->",
"<section id=\"live\"><div class=\"wrap\">",
"  <h2>Live coding, daily.</h2>",
"  <p class=\"lead\">Two sessions a day — morning and evening — building real projects and answering your questions on YouTube.</p>",
"  <div class=\"tl\" aria-hidden=\"true\"><div class=\"tl-track\" id=\"tlTrack\"></div><div class=\"tl-axis\" id=\"tlAxis\"></div></div>",
"  <div class=\"sched\" id=\"sched\"></div>",
"  <a class=\"btn p\" data-link=\"youtube\" href=\"https://youtube.com/@classeswithme_1?si=37my6EtoI4w0E1UU\">Subscribe &amp; watch</a>",
"</div></section>",
"",
"<!-- ============================ UPCOMING ============================ -->",
"<section id=\"upcoming\"><div class=\"wrap\">",
"<h2>Coming up</h2>",
"  <div class=\"up\" id=\"ug\"></div>",
"</div></section>",
"",
"</main>",
"<footer style=\"margin-top:0\"><div class=\"wrap\">",
"  <div class=\"f-logo\"><span class=\"xm xm-hat\" aria-hidden=\"true\"><svg viewBox=\"0 0 64 54\"><use href=\"#xm-hatg\"/></svg></span>classeswithme</div>",
"  <div class=\"f-mid\">",
"    <div><p>Building the future of data analytics education, one project at a time.</p><p class=\"f-bye\">Class dismissed. See you tomorrow!</p></div>",
"    <div class=\"f-links\"><a data-link=\"youtube\" href=\"https://youtube.com/@classeswithme_1?si=37my6EtoI4w0E1UU\">YouTube</a><a data-link=\"linkedin\" href=\"https://www.linkedin.com/in/shubham-sarkar/\">LinkedIn</a><a data-link=\"email\" href=\"mailto:classeswithme@gmail.com\">Email</a><a data-link=\"telegram\" href=\"https://t.me/classeswithme_youtube\">Telegram</a></div>",
"  </div>",
"  <div class=\"f-end\"><span>© <span id=\"year\"></span> classeswithme. All projects crafted with passion.</span><span><span>classeswithme</span></span></div>",
"</div><div class=\"xm xm-scene\" aria-hidden=\"true\"><svg viewBox=\"0 0 1600 220\" preserveAspectRatio=\"xMidYMax slice\" focusable=\"false\">",
" <defs>",
"  <linearGradient id=\"xm-h1\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c9d8ee\"/><stop offset=\"1\" stop-color=\"#96aed5\"/></linearGradient>",
"  <linearGradient id=\"xm-h2\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f7faff\"/><stop offset=\"1\" stop-color=\"#d2dff2\"/></linearGradient>",
"  <radialGradient id=\"xm-wl\"><stop offset=\"0\" stop-color=\"#ffcf73\" stop-opacity=\".8\"/><stop offset=\"1\" stop-color=\"#ffcf73\" stop-opacity=\"0\"/></radialGradient>",
" </defs>",
" <path d=\"M0 150C160 116 320 128 470 140S780 108 980 128 1320 100 1600 134V220H0Z\" fill=\"#9db4d8\" opacity=\".2\"/>",
" <path d=\"M90 142l-10 22h20zM150 134l-12 28h24zM300 136l-9 20h18zM1030 124l-11 26h22zM1110 120l-9 22h18zM1400 114l-12 28h24zM1480 122l-9 22h18z\" fill=\"#8aa4cd\" opacity=\".26\"/>",
" <path d=\"M0 176C200 146 410 158 610 168S990 142 1200 158 1470 150 1600 160V220H0Z\" fill=\"url(#xm-h1)\"/>",
" <g opacity=\".92\">",
"  <use href=\"#xm-pine\" transform=\"translate(120 168) scale(.55)\"/>",
"  <use href=\"#xm-pine\" transform=\"translate(232 161) scale(.68)\"/>",
"  <use href=\"#xm-pine\" transform=\"translate(470 167) scale(.5)\"/>",
"  <use href=\"#xm-pine\" transform=\"translate(1085 155) scale(.6)\"/>",
"  <use href=\"#xm-pine\" transform=\"translate(1318 160) scale(.72)\"/>",
"  <use href=\"#xm-pine\" transform=\"translate(1528 162) scale(.55)\"/>",
" </g>",
" <!-- a cabin with warm windows and a wreath on the door -->",
" <g transform=\"translate(-36 0)\">",
" <ellipse class=\"xm-win\" cx=\"595\" cy=\"179\" rx=\"36\" ry=\"7\" fill=\"url(#xm-wl)\"/>",
" <ellipse class=\"xm-win\" cx=\"657\" cy=\"179\" rx=\"36\" ry=\"7\" fill=\"url(#xm-wl)\"/>",
" <rect x=\"650\" y=\"96\" width=\"14\" height=\"30\" fill=\"#7a3e22\"/>",
" <path d=\"M647.5 98c1.6-5.6 17.4-5.6 19 0z\" fill=\"#f4f8ff\"/>",
" <g class=\"xm-smoke\" fill=\"#dde6f4\"><circle cx=\"657\" cy=\"88\" r=\"5\"/><circle cx=\"657\" cy=\"88\" r=\"5\"/><circle cx=\"657\" cy=\"88\" r=\"5\"/></g>",
" <rect x=\"572\" y=\"128\" width=\"108\" height=\"46\" fill=\"#6a3a20\"/>",
" <path d=\"M572 137.5h108M572 147h108M572 156.5h108M572 166h108\" stroke=\"#4e2914\" stroke-width=\"1.3\"/>",
" <path d=\"M558 135 626 92l68 43z\" fill=\"#3a2015\"/>",
" <path d=\"M552 135.5 626 87.5l74 48c-1.6 2.6-4.4 3-6.6 1.6-.4 3-2.8 4.4-5 3.2-1 2-3.6 2.4-5.2.8L626 98.2 569.8 137.6c-1.4 1.8-4.2 1.6-5.2-.6-2.2 1.4-4.8.4-5.4-2-2.2 1.4-5.6.8-7.2-1.5z\" fill=\"#f4f8ff\"/>",
" <g class=\"xm-win\"><rect x=\"584\" y=\"142\" width=\"22\" height=\"17\" rx=\"1.5\" fill=\"#ffcf6a\"/><rect x=\"646\" y=\"142\" width=\"22\" height=\"17\" rx=\"1.5\" fill=\"#ffcf6a\"/></g>",
" <path d=\"M595 142v17M584 150.5h22M657 142v17M646 150.5h22\" stroke=\"#4e2914\" stroke-width=\"1.6\"/>",
" <path d=\"M582.5 141h25M644.5 141h25\" stroke=\"#f4f8ff\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>",
" <rect x=\"616\" y=\"144\" width=\"20\" height=\"30\" rx=\"2\" fill=\"#47220f\"/>",
" <circle cx=\"626\" cy=\"154\" r=\"5.4\" fill=\"none\" stroke=\"#1f7a44\" stroke-width=\"2.8\"/>",
" <path d=\"M623.4 149.4l2.6 1.4 2.6-1.4-.6 2.6h-4z\" fill=\"#d3232b\"/>",
" <circle cx=\"632.6\" cy=\"160\" r=\"1.1\" fill=\"#e2b552\"/>",
" </g>",
" <!-- a lit tree beside the cabin -->",
" <g transform=\"translate(-36 0)\">",
" <use href=\"#xm-pine\" transform=\"translate(742 170) scale(.64)\"/>",
" <g class=\"xm-tw\"><circle cx=\"742\" cy=\"117\" r=\"1.9\" fill=\"#ffd24a\"/><circle cx=\"735\" cy=\"128\" r=\"1.9\" fill=\"#ff4d5a\"/><circle cx=\"749\" cy=\"131\" r=\"1.9\" fill=\"#4cb8ff\"/><circle cx=\"731\" cy=\"142\" r=\"1.9\" fill=\"#ffd24a\"/><circle cx=\"753\" cy=\"146\" r=\"1.9\" fill=\"#ff4d5a\"/><circle cx=\"740\" cy=\"151\" r=\"1.9\" fill=\"#36d983\"/><circle cx=\"727\" cy=\"158\" r=\"1.9\" fill=\"#4cb8ff\"/><circle cx=\"757\" cy=\"159\" r=\"1.9\" fill=\"#ffd24a\"/><circle cx=\"745\" cy=\"162\" r=\"1.9\" fill=\"#ff4d5a\"/></g>",
" <path d=\"M742 98.5l2.1 4.4 4.8.6-3.5 3.3.9 4.8-4.3-2.3-4.3 2.3.9-4.8-3.5-3.3 4.8-.6z\" fill=\"#ffd24a\"/>",
" </g>",
" <!-- the front field of snow -->",
" <path d=\"M0 196C260 178 520 192 800 186S1320 176 1600 192V220H0Z\" fill=\"url(#xm-h2)\"/>",
" <g fill=\"rgba(110,140,190,.36)\"><ellipse cx=\"600\" cy=\"186.0\" rx=\"2.6\" ry=\"1.2\"/><ellipse cx=\"616\" cy=\"190.3\" rx=\"2.6\" ry=\"1.2\"/><ellipse cx=\"632\" cy=\"187.9\" rx=\"2.6\" ry=\"1.2\"/><ellipse cx=\"648\" cy=\"192.2\" rx=\"2.6\" ry=\"1.2\"/><ellipse cx=\"664\" cy=\"189.8\" rx=\"2.6\" ry=\"1.2\"/><ellipse cx=\"680\" cy=\"194.2\" rx=\"2.6\" ry=\"1.2\"/><ellipse cx=\"696\" cy=\"191.7\" rx=\"2.6\" ry=\"1.2\"/><ellipse cx=\"712\" cy=\"196.1\" rx=\"2.6\" ry=\"1.2\"/><ellipse cx=\"728\" cy=\"193.6\" rx=\"2.6\" ry=\"1.2\"/><ellipse cx=\"744\" cy=\"198.0\" rx=\"2.6\" ry=\"1.2\"/><ellipse cx=\"760\" cy=\"195.5\" rx=\"2.6\" ry=\"1.2\"/><ellipse cx=\"776\" cy=\"199.8\" rx=\"2.6\" ry=\"1.2\"/></g>",
" <use href=\"#xm-pine\" transform=\"translate(70 199) scale(1.1)\"/>",
" <use href=\"#xm-pine\" transform=\"translate(175 195) scale(.78)\"/>",
" <use href=\"#xm-pine\" transform=\"translate(300 193) scale(1.25)\"/>",
" <use href=\"#xm-pine\" transform=\"translate(430 193) scale(.85)\"/>",
" <use href=\"#xm-pine\" transform=\"translate(1160 187) scale(.95)\"/>",
" <use href=\"#xm-pine\" transform=\"translate(1255 186) scale(1.3)\"/>",
" <use href=\"#xm-pine\" transform=\"translate(1372 189) scale(.82)\"/>",
" <use href=\"#xm-pine\" transform=\"translate(1468 192) scale(1.18)\"/>",
" <use href=\"#xm-pine\" transform=\"translate(1560 196) scale(.88)\"/>",
" <!-- a snowman who waves now and then -->",
" <g transform=\"translate(792 197) scale(1.08)\">",
"  <use href=\"#xm-snowbody\"/>",
"  <path d=\"M-8.6-33-19.5-40.5M-15.8-38-18-43.6\" stroke=\"#5a3a1e\" stroke-width=\"1.7\" stroke-linecap=\"round\" fill=\"none\"/>",
"  <path class=\"xm-wave\" d=\"M8.6-33 19.5-41M16-38.6 20.4-43.8\" stroke=\"#5a3a1e\" stroke-width=\"1.7\" stroke-linecap=\"round\" fill=\"none\"/>",
" </g>",
" <!-- a wooden sign -->",
" <g transform=\"translate(-88 0)\">",
" <rect x=\"1000\" y=\"152\" width=\"8\" height=\"44\" rx=\"1.5\" fill=\"#5e3519\"/>",
" <rect x=\"934\" y=\"123\" width=\"140\" height=\"33\" rx=\"4\" fill=\"#7b4a26\" stroke=\"#55301a\" stroke-width=\"2\"/>",
" <path d=\"M936 130h136M936 139.5h136M936 149h136\" stroke=\"#6a3d1f\" stroke-width=\"1\"/>",
" <g fill=\"#f4f8ff\"><rect x=\"931\" y=\"120\" width=\"146\" height=\"6.5\" rx=\"3.2\"/><ellipse cx=\"941\" cy=\"120.5\" rx=\"9\" ry=\"3.6\"/><ellipse cx=\"958\" cy=\"119.4\" rx=\"10\" ry=\"4.2\"/><ellipse cx=\"978\" cy=\"120.2\" rx=\"9\" ry=\"3.4\"/><ellipse cx=\"997\" cy=\"119\" rx=\"11\" ry=\"4.4\"/><ellipse cx=\"1019\" cy=\"120.2\" rx=\"9\" ry=\"3.5\"/><ellipse cx=\"1039\" cy=\"119.2\" rx=\"10\" ry=\"4.2\"/><ellipse cx=\"1059\" cy=\"120.3\" rx=\"9\" ry=\"3.4\"/><ellipse cx=\"1072\" cy=\"121\" rx=\"6\" ry=\"3\"/><circle cx=\"952\" cy=\"127.6\" r=\"1.8\"/><circle cx=\"1011\" cy=\"128\" r=\"2.1\"/><circle cx=\"1048\" cy=\"127.4\" r=\"1.6\"/></g>",
" <text x=\"1004\" y=\"147\" text-anchor=\"middle\" font-family=\"Kalam,'Bradley Hand','Segoe Print',cursive\" font-weight=\"700\" font-size=\"17\" fill=\"#fff1c9\">Merry Christmas!</text>",
" </g>",
"</svg></div></footer>",
"",
"<button id=\"tip\" aria-label=\"Get a data tip\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1.1 2h5c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3z\"/></svg></button>",
"<div id=\"note\" role=\"status\" aria-live=\"polite\"></div>",
"<div id=\"peek\" aria-hidden=\"true\"><img alt=\"\"></div>",
"",
"<!-- the globe, opened big (tap the globe in the Membership section) -->",
"<div id=\"gm\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"gmTitle\">",
"  <button class=\"ibtn\" id=\"gmX\" aria-label=\"Close the globe\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg></button>",
"  <div class=\"gm-in\">",
"  <div class=\"gm-stage\" id=\"gmStage\"><canvas id=\"gmCv\" aria-hidden=\"true\"></canvas></div>",
"  <div class=\"card gm-side\">",
"    <div class=\"cap\"><span>reach.log</span><span id=\"gmCount\"></span></div>",
"    <div class=\"bd\">",
"      <h3 id=\"gmTitle\">Chhattisgarh, India to the world</h3>",
"      <p>Every line runs from <span id=\"gmHome\">Chhattisgarh, India</span> to a country where you can join the membership on YouTube. Drag the globe to look around.</p>",
"      <div class=\"gm-h\">lines landing now</div>",
"      <ul id=\"gmFeed\" aria-hidden=\"true\"></ul>",
"      <p class=\"gm-note\">No line to your country? YouTube does not sell channel memberships everywhere yet. Pakistan, Bangladesh, Nepal, Sri Lanka and Russia are not on its list.</p>",
"      <a class=\"btn p\" data-link=\"join\" href=\"https://www.youtube.com/channel/UC23Ae14UR3bU9ywZ7Wm7f0A/join\">Join the membership</a>",
"    </div>",
"  </div>",
"  </div>",
"</div>",
"<!-- thank-you card: filled in from \"thanks\" (# 4 of the EDIT ZONE), hidden while that list has no fresh lines -->",
"<div id=\"ty\" aria-hidden=\"true\"></div>",
"",
"<dialog id=\"library\" aria-labelledby=\"lib-title\">",
"  <header class=\"libbar\">",
"    <div class=\"libhead\"><svg><use href=\"#shine\"/></svg><h2 id=\"lib-title\">Member videos</h2></div>",
"    <div id=\"choices\"><button type=\"button\" data-tier=\"0\"></button><button type=\"button\" data-tier=\"1\"></button></div>",
"    <button type=\"button\" autofocus id=\"libX\" class=\"ibtn\" aria-label=\"Close video preview\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6L18 18 M6 18L18 6\"/></svg></button>",
"  </header>",
"  <div class=\"libscroll\">",
"    <div class=\"bouquet\">",
"      <div id=\"hub\"><div aria-hidden=\"true\" class=\"parcel\" data-color=\"ruby\"></div><strong id=\"hubprice\"></strong><span id=\"hubcount\"></span><a class=\"libjoin\" data-link=\"join\">Join on YouTube</a></div>",
"      <div id=\"petals\"></div>",
"    </div>",
"  </div>",
"  <div class=\"libfoot\">",
"    <select id=\"release\" aria-label=\"Choose a release month\" hidden></select>",
"    <span id=\"libcount\" aria-live=\"polite\"></span>",
"    <div class=\"pages\" hidden><button id=\"earlier\" type=\"button\">Previous</button><span id=\"pagecount\"></span><button id=\"later\" type=\"button\">Next</button></div>",
"    <a class=\"libjoin\" data-link=\"join\">Join on YouTube</a>",
"  </div>",
"  <canvas id=\"firework\" aria-hidden=\"true\"></canvas>",
"</dialog>"
].join("\n");
document.currentScript.runHoliday=function(SITE){

(function(){
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=SITE.hero.motion==='off'||matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const run=(name,fn)=>{try{fn()}catch(e){console.error('[classeswithme] '+name+':',e)}};
const p2=n=>String(n).padStart(2,'0');
const OFF=19800000;                                   // IST = UTC + 5:30
const ist=()=>new Date(Date.now()+OFF);               // read it with getUTC...()
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const NUM=['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen','Twenty'];
const word=n=>NUM[n]||String(n);
const longDate=d=>p2(d.getUTCDate())+' '+MON[d.getUTCMonth()]+' '+d.getUTCFullYear();
const PLAY='<svg class="ic" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.2 10.5 6l-8 4.8z"/></svg>';
const ytId=u=>{const m=String(u).match(/(?:youtu\.be\/|\/live\/|\/shorts\/|\/embed\/|[?&]v=)([\w-]{11})/);return m?m[1]:''};
const go=()=>{document.body.classList.add('ready');document.dispatchEvent(new Event('cwm-go'))};
const whenGo=fn=>document.body.classList.contains('ready')?fn():document.addEventListener('cwm-go',fn,{once:true});
const XM={on:document.documentElement.classList.contains('xmas')};   // the Christmas theme ("christmas" in the EDIT ZONE)

// ---- if the EDIT ZONE has a typo, say so instead of showing a broken page
let OK=true;try{OK=typeof SITE==='object'&&!!SITE.today}catch(e){OK=false}
if(!OK){$('#loader').classList.add('done');go();
  document.body.insertAdjacentHTML('beforeend','<div id="cfgerr">There is a typo in the EDIT ZONE at the top of index.html. Check for a missing quote "  or a missing comma , on the line you changed last.</div>');
  return}

// ---- YouTube thumbnail straight from a video link (no upload needed)
function loadThumb(img,id,ok,fail){if(COVERS[id]){img.onload=()=>ok&&ok();img.onerror=()=>fail&&fail();img.src=COVERS[id];return}const q=['maxresdefault','hqdefault'];let k=0;
  const u=()=>'https://i.ytimg.com/vi/'+id+'/'+q[k]+'.jpg',next=()=>{if(++k<q.length)img.src=u();else fail&&fail()};
  img.onload=()=>{img.naturalWidth>121?ok&&ok():next()};img.onerror=next;img.src=u()}

// ---- the galaxy: twinkling stars with a little depth, a denser band across the middle, the odd shooting star
run('sky',()=>{const cv=$('#stars'),x=cv.getContext('2d'),R=Math.random,POOL=[];let W=0,H=0,d=1,pal=[],al=1,dark=true,mx=0,my=0,tx=0,ty=0,sh=null,nextSh=0;
for(let i=0;i<460;i++){const band=i%10<3,big=!band&&R()<.065;let px=R(),py=R();
 if(band){const t=R(),g=(R()+R()+R()-1.5)*.12;px=-.1+1.2*t+g*.35;py=.8-.64*t+g}
 POOL.push({x:px,y:py,big,r:big?1.3+R()*.9:band?.4+R()*.5:.45+R()*.95,a:big?1:band?.35+R()*.5:.45+R()*.55,d:band?.05:.02+R()*.12,s:.5+R()*2.1,p:R()*6.28,c:R()*4|0})}
const theme=()=>{dark=document.documentElement.dataset.theme==='dark';pal=dark?['#ffffff','#cfe0ff','#ffe9a8','#cbbaff']:['#1a3bd6','#4f68e6','#7a3fe0','#1a3bd6'];al=dark?1:.6};
const size=()=>{d=Math.min(devicePixelRatio||1,2);const w=cv.clientWidth,h=cv.clientHeight;if(!w||(w===W&&h===H))return;W=w;H=h;cv.width=Math.round(W*d);cv.height=Math.round(H*d)};
function draw(t){x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);
 const n=XM.on&&!dark?0:Math.max(90,Math.min(POOL.length,Math.round(W*H/3900))),sy=RM?0:scrollY,HH=H+60;mx+=(tx-mx)*.05;my+=(ty-my)*.05;
 for(let i=0;i<n;i++){const s=POOL[i],px=s.x*W+mx*s.d*240,py=(((s.y*HH-sy*s.d)%HH)+HH)%HH-30+my*s.d*240,k=s.a*al*(RM?.9:.6+.4*Math.sin(t*.001*s.s+s.p));
  x.fillStyle=pal[s.c];x.globalAlpha=k;
  if(s.r<.8)x.fillRect(px,py,s.r*2,s.r*2);else{x.beginPath();x.arc(px,py,s.r,0,6.283);x.fill()}
  if(s.big){x.globalAlpha=k*.15;x.beginPath();x.arc(px,py,s.r*4.5,0,6.283);x.fill();x.globalAlpha=k*.7;x.fillRect(px-s.r*4.5,py-.4,s.r*9,.8);x.fillRect(px-.4,py-s.r*4.5,.8,s.r*9)}}
 if(dark&&!RM){if(!sh&&t>nextSh){const dir=R()<.5?1:-1;sh={x:W*(.15+R()*.7),y:H*(.04+R()*.3),vx:dir*(520+R()*260),vy:230+R()*150,l:0,m:.75+R()*.35,t0:t};nextSh=t+(XM.on?15000:5000)+R()*8000}
  if(sh){const e=(t-sh.t0)/1000;if(e>sh.m)sh=null;else{const hx=sh.x+sh.vx*e,hy=sh.y+sh.vy*e,q=Math.sin(Math.PI*e/sh.m),g=x.createLinearGradient(hx,hy,hx-sh.vx*.16,hy-sh.vy*.16);
   g.addColorStop(0,'rgba(255,255,255,'+(.95*q).toFixed(3)+')');g.addColorStop(1,'rgba(255,255,255,0)');x.globalAlpha=1;x.strokeStyle=g;x.lineWidth=1.7;x.lineCap='round';x.beginPath();x.moveTo(hx,hy);x.lineTo(hx-sh.vx*.16,hy-sh.vy*.16);x.stroke()}}}
 x.globalAlpha=1;
 if(XM.sky){XM.sky(x,t,W,H,dark,mx,my);x.globalAlpha=1;x.globalCompositeOperation='source-over'}}
XM.skyDraw=draw;
theme();size();
new MutationObserver(()=>{theme();if(RM)draw(0)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
addEventListener('resize',()=>{size();if(RM)draw(0)});
if(RM){draw(0);const o=$('#orbits');o&&o.pauseAnimations&&o.pauseAnimations();return}
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){tx=.5-e.clientX/innerWidth;ty=.5-e.clientY/innerHeight}},{passive:true});
nextSh=performance.now()+3500;
let lastSky=0;(function loop(t){requestAnimationFrame(loop);if(document.hidden||document.body.classList.contains("hushed")||t-lastSky<46)return;lastSky=t;if(!W)size();draw(t)})(performance.now())});

go();
// ---- theme toggle + mobile menu
run('theme',()=>{const R=document.documentElement,b=$('#theme');
  const show=t=>{R.dataset.theme=t;b.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode');b.title=b.getAttribute('aria-label')};
  show(R.dataset.theme==='dark'?'dark':'light');
  b.onclick=()=>{const t=R.dataset.theme==='dark'?'light':'dark';show(t);try{localStorage.setItem('cwm-space-sky',t)}catch(e){}}});
run('menu',()=>{const m=$('#menu'),l=$('#links');const set=o=>{l.classList.toggle('open',o);m.setAttribute('aria-expanded',o)};
  m.onclick=()=>set(!l.classList.contains('open'));$$('#links a').forEach(a=>a.addEventListener('click',()=>set(false)))});

// ---- channel links
run('links',()=>{const C=SITE.channel||{};$$('[data-link]').forEach(a=>{const k=a.dataset.link;if(k==='email'){if(C.email)a.href='mailto:'+C.email}else if(C[k])a.href=C[k]})});
run('price',()=>{
  $('#fromJanuary').textContent=SITE.premiumHeading;
  $('#memberMessage').textContent=SITE.premiumMessage;
  $('#year').textContent=ist().getUTCFullYear();
  if(SITE.price)$('#price').textContent=SITE.price;if(SITE.price2)$('#price2').textContent=SITE.price2});

// ---- handwritten date, top right of the page
run('date',()=>{const t=ist();$('#datestamp').textContent=DAY[t.getUTCDay()]+', '+p2(t.getUTCDate())+' / '+p2(t.getUTCMonth()+1)+' / '+t.getUTCFullYear()});

// ---- today's video + monthly project
run('today',()=>{const t=SITE.today,pr=SITE.project,now=ist(),auto=d=>!d||/^auto$/i.test(String(d).trim());
  const d1=auto(t.date)?longDate(now):t.date,d2=auto(pr.date)?'01 '+MON[now.getUTCMonth()]+' '+now.getUTCFullYear():pr.date;
  const one=(o,kind,when,ico)=>'<a class="fcard" href="'+esc(o.link)+'"><div class="ftop"><span><svg><use href="#'+ico+'"/></svg>'+kind+'</span><time>'+esc(when)+'</time></div><div class="fbody"><div class="shot"><img alt="" data-yt="'+ytId(o.link)+'"><span class="play">'+PLAY+'</span></div><div><h3>'+esc(o.title)+'</h3><p>'+esc(o.about)+'</p></div></div></a>';
  $('#feat').innerHTML=one(t,"Today’s topic",d1,'yout')+one(pr,'Project of the month',d2,'folder');

  $$('#feat img').forEach(i=>{const id=i.dataset.yt;if(id)loadThumb(i,id,()=>i.parentNode.classList.add('ok'))});
  $('#newTitle').textContent=pr.title});

// ---- projects, case studies, courses, upcoming, totals
run('lists',()=>{const P=SITE.projects||[],CS=SITE.caseStudies||[],CO=SITE.courses||[],UP=SITE.upcoming||[];
  const tg=a=>'<span class="tags">'+(a||[]).map(t=>'<span>'+esc(t)+'</span>').join('')+'</span>';
  $('#pg').innerHTML=P.map((x,i)=>{const nw=x.isNew||x.link===SITE.project.link;
    return '<a class="rw" href="'+esc(x.link)+'" data-yt="'+ytId(x.link)+'"><span class="n">'+(i+1)+'</span><span class="f">'+esc(x.file)+'</span><span class="ti"><b>'+esc(x.title)+'</b>'+(nw?'<i class="nw">new!</i>':'')+'<em>'+esc(x.about)+'</em></span>'+tg(x.tags)+'<span class="ar">'+PLAY+'</span></a>'}).join('');
  $('#projRows').textContent=P.length+(P.length===1?' row':' rows');
  $('#projLead').textContent=word(P.length)+' hands-on builds across SQL, Python, Power BI and Excel — real datasets, real dashboards.';
  $('#cg').innerHTML=CS.map(x=>'<a class="card cs" href="'+esc(x.link)+'"><span class="stamp">solved ✓</span><span class="f">'+esc(x.file)+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.about)+'</p><span class="go">'+PLAY+'Watch now</span></a>').join('');
  const logo=n=>{const t=n&&document.getElementById('logo-'+String(n).trim().toLowerCase());return t?t.innerHTML.trim():''};   // a course logo from # 6 of the EDIT ZONE
  $('#kg').innerHTML=CO.map(x=>{const lg=logo(x.logo);
    return '<a class="card co" href="'+esc(x.link)+'"><span class="cover'+(lg?' has-logo" aria-hidden="true':'')+'">'+(lg||esc(x.cover||String(x.title).split(' ')[0]))+'</span><span class="tx"><span class="lvl">'+esc(x.level)+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.about)+'</p>'+tg(x.tags)+'</span></a>'}).join('');
  $('#courseLead').textContent=word(CO.length)+' deep, structured playlists from first query to production-ready skills.';
  $('#ug').innerHTML=UP.map(x=>'<a href="'+esc(x.link)+'"><span class="m">'+esc(x.month)+'</span><span><h3>'+esc(x.title)+'</h3><p>'+esc(x.about)+'</p></span><span class="path">'+esc(x.path)+'</span></a>').join('');
  $('#big').innerHTML=[[P.length,'Project playlists'],[CS.length,'Case studies'],[CO.length,'Course playlists'],['365+','Video tutorials'],[(SITE.sessions||[]).length,'Daily streams']].map(s=>'<div><div class="n">'+s[0]+'</div><div class="l">'+s[1]+'</div></div>').join('')});

// ---- hover a project row: its video thumbnail follows the cursor
run('peek',()=>{if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  const pk=$('#peek'),im=pk.querySelector('img');let tx=0,ty=0,x=0,y=0,on=false,raf=0,cur='';
  const loop=()=>{x+=(tx-x)*.2;y+=(ty-y)*.2;pk.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+Math.max(-8,Math.min(8,(tx-x)*.06)).toFixed(2)+'deg)';raf=on||Math.abs(tx-x)>.5?requestAnimationFrame(loop):0};
  const aim=e=>{tx=Math.min(e.clientX+22,innerWidth-326);ty=e.clientY-206;if(ty<76)ty=e.clientY+30};
  $$('.rw[data-yt]').forEach(r=>{const id=r.dataset.yt;if(!id)return;
    r.addEventListener('pointerenter',e=>{aim(e);if(!on){x=tx;y=ty}on=true;cur=id;loadThumb(im,id,()=>{if(on&&cur===id)pk.classList.add('on')},()=>pk.classList.remove('on'));if(!raf)loop()});
    r.addEventListener('pointermove',aim);
    r.addEventListener('pointerleave',()=>{on=false;cur='';pk.classList.remove('on')})})});

// ---- typed query
run('typing',()=>{const q="SELECT skill, hours_practiced\nFROM classeswithme\nWHERE practice = 'daily'\nORDER BY growth DESC;",el=$('#typed');let i=0;
  const paint=c=>{el.innerHTML=esc(q.slice(0,i)).replace(/'[^']*'?/g,m=>'<span class="s">'+m+'</span>').replace(/\b(SELECT|FROM|WHERE|ORDER BY|DESC)\b/g,'<span class="k">$1</span>')+(c?'<span class="caret">▌</span>':'')};
  const done=()=>{$('#res').style.opacity=1;$$('.rrow b').forEach(b=>b.style.width=b.dataset.w+'%')};
  $('#b64').textContent='[b.64] '+btoa(q);
  if(RM){i=q.length;paint(false);done();return}
  paint(true);whenGo(()=>setTimeout(function ty(){paint(true);if(i++<q.length)setTimeout(ty,26);else setTimeout(done,300)},500))});

// ---- upload countdown: a new project every 1st of the month, 00:00 IST
run('countdown',()=>{(function c(){const now=Date.now(),t=new Date(now+OFF),tgt=Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+1,1)-OFF,d=Math.max(0,tgt-now);
  const D=Math.floor(d/864e5),H=Math.floor(d%864e5/36e5),M=Math.floor(d%36e5/6e4),S=Math.floor(d%6e4/1e3);
  $('#clock').textContent=D+'d '+p2(H)+':'+p2(M)+':'+p2(S);
  $('#date').textContent=new Date(tgt+OFF).toLocaleDateString('en-GB',{timeZone:'UTC',day:'2-digit',month:'short',year:'numeric'})+', 12:00 AM IST';
  setTimeout(c,1000)})()});

// ---- live: status chip, day timeline, session cards (all from the timings in the EDIT ZONE)
run('live',()=>{const mins=s=>{const a=String(s).split(':').map(Number);return a[0]*60+(a[1]||0)};
  const f12=m=>{m=((m%1440)+1440)%1440;const h=Math.floor(m/60);return ((h%12)||12)+':'+p2(m%60)+' '+(h<12?'AM':'PM')};
  const dur=m=>m>=60?Math.floor(m/60)+'h '+p2(m%60)+'m':m+' min';
  const S=(SITE.sessions||[]).map((s,i)=>({name:s.name,label:s.label,i,a:mins(s.start),b:mins(s.end),link:(SITE.live||{})['session'+(i+1)]||SITE.channel.youtube}));
  const diff=-new Date().getTimezoneOffset()-330;     // viewer's clock compared with IST, in minutes
  $('#tlTrack').innerHTML=S.map(s=>'<a class="tl-b" id="tlb'+s.i+'" href="'+esc(s.link)+'" tabindex="-1" style="left:'+(s.a/14.4)+'%;width:'+((s.b-s.a)/14.4)+'%"><span class="tl-n">'+esc(s.name)+'</span><span class="tl-s">'+p2(s.i+1)+'</span></a>').join('')+'<i class="tl-now" id="tlNow"><b></b></i>';
  $('#tlAxis').innerHTML=[0,3,6,9,12,15,18,21,24].map((h,k)=>'<span class="'+(k%2?'odd':'')+'" style="left:'+(h/.24)+'%">'+((h%12)||12)+(h%24<12?' AM':' PM')+'</span>').join('');
  $('#sched').innerHTML=S.map(s=>'<a class="card ses" id="ses'+s.i+'" href="'+esc(s.link)+'"><div class="cap"><span>'+esc(s.name)+'</span><span>'+esc(s.label)+'</span></div><div class="bd"><div class="when">'+f12(s.a)+' – '+f12(s.b)+'</div><div class="tz">IST'+(diff?'. That is '+f12(s.a+diff)+' – '+f12(s.b+diff)+' your time':'')+'</div><div class="st"><i class="dot"></i><span></span></div></div></a>').join('');
  const st=$('#status'),stx=$('#statusTxt'),nw=$('#tlNow');
  function upd(){const t=ist(),now=t.getUTCHours()*60+t.getUTCMinutes(),on=S.find(s=>now>=s.a&&now<s.b);let best=1e9;
    nw.style.left=(now/14.4)+'%';nw.querySelector('b').textContent='now, '+f12(now)+' IST';{const bw=nw.firstChild.offsetWidth/2+4,tw=nw.parentNode.clientWidth,px=now/1440*tw;nw.classList.toggle('l',px<bw);nw.classList.toggle('r',px>tw-bw)}   // keep the label inside the track on any screen width
   
    S.forEach(s=>{const live=on===s,w=((s.a-now)%1440+1440)%1440;if(!live)best=Math.min(best,w);
      $('#ses'+s.i).classList.toggle('on',live);$('#tlb'+s.i).classList.toggle('on',live);
      $('#ses'+s.i+' .st span').textContent=live?'On air now. Join the stream':'Starts in '+dur(w)});
    st.classList.toggle('on',!!on);$('.navlive').classList.toggle('on',!!on);
    if(on){stx.textContent='On air now: '+on.name+', until '+f12(on.b)+' IST';st.href=on.link;st.target='_blank'}
    else{stx.textContent=S.length?'Next live class in '+dur(best):'Streaming daily';st.href='#live';st.target='_self'}}
  upd();setInterval(upd,20000)});

// ---- Rocket Glider: collect the 5 tools, dodge data errors, answer the quiz
run('game',()=>{const cv=$('#life'),x=cv.getContext('2d'),W=200,H=100,RK=XM.on?['....RRw...','...wFw....','.ss.RR...g','sssRRRRbgg','bbbbbbbbbg','.bbbbbbbb.','.ggggggggg']:['ff........','fffbbbb...','.bbybbbbn.','.bbybbbbnn','.bbybbbbn.','fffbbbb...','ff........'],XC={R:'#ef3340',w:'#ffffff',F:'#f6c9a8',s:'#a06a34'};   // at Christmas the rocket is Santa's sleigh
const F={S:'111100111001111',Q:'111101101111001',L:'100100100100111',P:'111101111100100',Y:'101101111010010',X:'101101010101101',B:'110101110101110',I:'111010010010111',N:'110101101101101',U:'101101101101111',R:'110101110101101',E:'111100110100111',A:'010101111101101',F:'111100110100100','#':'101111101111101','0':'111101101101111','÷':'010000111000010','∑':'111100010100111'};
const TOOLS=[['SQL','#2f6bff'],['PY','#d99a00'],['XL','#1f9d4d'],['BI','#8a4be8'],['∑','#0aa3a3']],BAD=['NULL','NAN','#REF','÷0'];
const QB={
NULL:[["NULL = NULL in SQL returns…",["NULL (unknown)","TRUE"]],["Correct way to find missing values in SQL?",["WHERE col IS NULL","WHERE col = NULL"]],["Does COUNT(col) count NULL values?",["No","Yes"]],["Does COUNT(*) count rows that contain NULLs?",["Yes","No"]],["Which function replaces NULL with a default value?",["COALESCE()","CONCAT()"]],["NULL + 5 in SQL gives…",["NULL","5"]],["AVG(col) treats NULLs how?",["Ignores them","Counts them as 0"]],["NULL means…",["Missing / unknown value","Zero"]],["In a LEFT JOIN, unmatched right-side columns become…",["NULL","0"]],["In pandas, df.isnull() returns…",["A True/False mask","The number of rows"]]],
NAN:[["In Python, float('nan') == float('nan') is…",["False","True"]],["Pandas method to remove rows with NaN?",["dropna()","fillna()"]],["Pandas method to replace NaN with a value?",["fillna()","dropna()"]],["NaN stands for…",["Not a Number","Null and None"]],["What type is np.nan?",["float","int"]],["df.isna().sum() gives…",["NaN count per column","Total rows"]],["Does pandas .mean() skip NaN by default?",["Yes","No"]],["Correct way to test for NaN in NumPy?",["np.isnan(x)","x == np.nan"]],["np.float64(0)/0 gives…",["nan","0"]],["An int column with a NaN in pandas becomes…",["float64","int64"]]],
'#REF':[["Excel #REF! means…",["Invalid cell reference","Wrong data type"]],["Most common cause of #REF!?",["Deleting a referenced row/column","Dividing by zero"]],["Which symbol locks a cell reference?",["$","#"]],["VLOOKUP with col_index larger than the table gives…",["#REF!","#N/A"]],["Function to catch any formula error?",["IFERROR()","IFS()"]],["=A1 copied one row down becomes…",["=A2","=A1"]],["Does $A$1 change when the formula is copied?",["No","Yes"]],["VLOOKUP value not found gives…",["#N/A","#REF!"]],["Quickest fix right after deleting a needed column?",["Ctrl+Z (undo)","Ctrl+S (save)"]],["INDIRECT(\"Sheet9!A1\") on a missing sheet returns…",["#REF!","#VALUE!"]]],
'÷0':[["Excel's divide-by-zero error is…",["#DIV/0!","#NUM!"]],["Safe SQL division a / b?",["a / NULLIF(b, 0)","a / ISNULL(b)"]],["Python 5 / 0 raises…",["ZeroDivisionError","ValueError"]],["NumPy np.float64(1)/0 gives…",["inf","0"]],["Show 0 instead of #DIV/0! in Excel with…",["IFERROR(A1/B1, 0)","ROUND(A1/B1, 0)"]],["Excel AVERAGE() of an empty range gives…",["#DIV/0!","0"]],["Any number ÷ 0 is mathematically…",["Undefined","0"]],["0 ÷ 5 equals…",["0","Undefined"]],["PostgreSQL SELECT 1/0 gives…",["A division-by-zero error","NULL"]],["Mean = sum ÷ ?",["count","max"]]]};
let lives=3,vis=true;const heart=()=>'♥'.repeat(lives)+'♡'.repeat(3-lives),hint=t=>{$('#hint').textContent=t};
function ask(it){st=3;const pool=QB[it.t],pick=pool[Math.random()*pool.length|0],qq=pick[0],op=pick[1],ans=op[0],sh=[...op].sort(()=>Math.random()-.5);
 $('#qt').textContent='⚠ '+it.t+' error. Lives '+heart();$('#qq').textContent=qq;$('#qf').textContent='Answer correctly to keep going';
 const qo=$('#qo');qo.innerHTML='';sh.forEach(o=>{const b=document.createElement('button');b.textContent=o;b.onclick=()=>{
  [...qo.children].forEach(c=>{c.disabled=true;if(c.textContent===ans)c.className='ok'});const ok=o===ans;if(!ok){b.className='no';lives--}
  $('#qt').textContent='⚠ '+it.t+' error. Lives '+heart();
  $('#qf').textContent=ok?'✓ Correct! Error fixed.':lives>0?'✗ Wrong. '+lives+' chance'+(lives>1?'s':'')+' left':'✗ Out of chances. Back to the start';
  setTimeout(()=>{$('#qz').classList.remove('on');if(lives<=0){end();lives=3}else{items=items.filter(z=>z!==it);v=-1.5;st=1;hint('Collect the tools, dodge the errors')}cv.focus({preventScroll:true})},1100)};qo.appendChild(b)});
 $('#qz').classList.add('on')}
const txt=(t,px,py,c)=>{x.fillStyle=c;[...t].forEach((ch,i)=>{const g=F[ch];if(g)for(let k=0;k<15;k++)if(g[k]==='1')x.fillRect(px+i*4+k%3,py+((k/3)|0),1,1)})};
const sl=$('#slots');sl.innerHTML=TOOLS.map(t=>'<span>'+t[0]+'</span>').join('');
const CS=getComputedStyle(document.documentElement),css=n=>CS.getPropertyValue(n).trim();
let y,v,items,trail,sc,best=0,st=0,f,off=0,got=new Set();
const GS=[];for(let k=0;k<46;k++)GS.push({x:Math.random()*W,y:Math.random()*(H-24)|0,d:.12+Math.random()*.5,a:.3+Math.random()*.6,t:500+Math.random()*1400,p:Math.random()*6.28});
try{best=+localStorage.getItem('cwm-best')||0}catch(e){}
function slots(){[...sl.children].forEach((e,i)=>{const on=got.has(TOOLS[i][0]);e.className=on?'on':'';e.style.background=on?TOOLS[i][1]:''})}
function reset(){lives=3;y=40;v=0;items=[];trail=[];sc=0;f=0;got.clear();slots()}
function flap(){if(st===3)return;if(st===2||st===0){reset();st=1}v=-2.3;if(st===1)hint('Collect the tools, dodge the errors')}
function end(){st=2;if(sc>best){best=sc;try{localStorage.setItem('cwm-best',best)}catch(e){}}hint('Three wrong answers. Tap to restart')}
function tick(){if(!vis||document.hidden||document.body.matches('.hushed,.docked'))return;const sp=Math.min(2.2,1.1+sc*.025);off+=sp;
 const ink=css('--ink'),pen=css('--pen'),red=css('--red'),hl=css('--hl');
 if(st===1){f++;v+=.16;y+=v;if(y<0){y=0;v=0}if(y>H-9){y=H-9;v=0}
  if(f%50===1){const bad=Math.random()<.3+Math.min(sc,30)*.008;let it;
   if(bad)it={t:BAD[Math.random()*4|0],c:'#dc2626',bad:1};
   else{const m=TOOLS.filter(z=>!got.has(z[0])),p=m.length&&Math.random()<.7?m:TOOLS,z=p[Math.random()*p.length|0];it={t:z[0],c:z[1]}}
   it.w=it.t.length*4+3;it.h=9;it.x=W;it.y=6+Math.random()*(H-21);items.push(it)}
  items.forEach(i=>i.x-=sp);items=items.filter(i=>i.x>-24&&!i.done);
  trail.push({x:28,y:y+2+Math.random()*3,vy:(Math.random()-.5)*.4,a:.85,c:f%3});trail.forEach(t=>{t.x-=sp;t.y+=t.vy;t.a-=.035});trail=trail.filter(t=>t.a>0);
  items.forEach(i=>{if(i.x<40&&i.x+i.w>31&&i.y<y+7&&i.y+i.h>y){if(i.bad){if(st===1)ask(i)}else{i.done=1;sc++;got.add(i.t);if(got.size===5){sc+=5;got.clear();hint('★ Analyst unlocked! +5 ★')}slots()}}})}
 else if(st===0)y=40+Math.sin(Date.now()/300)*5;
 x.clearRect(0,0,W,H);
 // stars drifting past, and a bar chart on the horizon
 const tn=Date.now();x.fillStyle=ink;GS.forEach(s=>{x.globalAlpha=s.a*(.55+.45*Math.sin(tn/s.t+s.p));x.fillRect((((s.x-off*s.d)%W)+W)%W|0,XM.on?((s.y+tn*.0035*(.3+s.d))%(H-22))|0:s.y,1,1)});
 const sh=off*.25,bi=Math.floor(sh/16);x.fillStyle=pen;
 for(let k=0;k<15;k++){const px=Math.round(k*16-sh%16),r=(k+bi)*7919%11,hh=7+r*2;x.globalAlpha=.16;x.fillRect(px,H-hh,12,hh);x.globalAlpha=.6;x.fillRect(px,H-hh,12,1);if(XM.on){x.fillStyle='#fff';x.globalAlpha=.85;x.fillRect(px,H-hh-1,12,2);x.fillRect(px+2+(r%3)*3,H-hh+1,2,1);x.fillStyle=pen}}
 x.globalAlpha=.7;x.fillStyle=ink;x.fillRect(0,H-1,W,1);
 const TC=[hl,pen,red];trail.forEach(t=>{x.globalAlpha=t.a;x.fillStyle=TC[t.c];x.fillRect(t.x|0,t.y|0,1,1)});x.globalAlpha=1;
 items.forEach(i=>{x.fillStyle=i.c;x.fillRect(i.x|0,i.y|0,i.w,i.h);if(i.bad){x.fillStyle=ink;x.fillRect(i.x|0,i.y|0,1,1);x.fillRect((i.x+i.w-1)|0,(i.y+i.h-1)|0,1,1)}txt(i.t,(i.x+2)|0,(i.y+2)|0,'#fff')});
 const bd=st===2?'#dc2626':pen,fy=y|0;
 if(XM.on){x.fillStyle=Math.random()<.5?hl:'#fff';x.fillRect(28-(Math.random()*3|0),fy+4+(Math.random()*3|0),1,1)}else{x.fillStyle=Math.random()<.5?hl:red;x.fillRect(28,fy+2,2,3);x.globalAlpha=.7;x.fillStyle=red;x.fillRect(26-(Math.random()*2|0),fy+3,2,1);x.globalAlpha=1}
 RK.forEach((r,ry)=>{for(let rx=0;rx<10;rx++){const ch=r[rx];if(ch==='.')continue;x.fillStyle=XM.on?(XC[ch]||(ch==='b'?(st===2?'#7d8594':'#c4122f'):hl)):(ch==='b'?bd:ch==='f'?red:hl);x.fillRect(30+rx,fy+ry,1,1)}});
 $('#score').textContent='Score '+sc+'   '+heart()+'   Best '+best}
cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.focus({preventScroll:true});flap()});
cv.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='ArrowUp'){e.preventDefault();flap()}});
if('IntersectionObserver' in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(cv);
reset();setInterval(tick,16)});

// ---- bell curve on the Maths card
run('bell',()=>{const cv=$('#bell'),x=cv.getContext('2d');let vis=true;
if('IntersectionObserver' in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(cv);
function draw(t){requestAnimationFrame(draw);if(!vis||document.hidden||document.body.matches('.hushed,.docked'))return;const d=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(cv.width!==Math.round(w*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
const cs=getComputedStyle(cv),acc=cs.getPropertyValue('--bc-acc').trim()||'#ffe85a',ink=cs.getPropertyValue('--bc-ink').trim()||'#fff',mut=cs.getPropertyValue('--bc-mut').trim()||'#ccc',f=u=>Math.exp(-u*u/2),X=u=>w/2+u*w/7.5,Y=v=>h-18-v*(h-34);
const sw=RM?1:Math.sin(t/1400)*1.6+.3;
x.beginPath();x.moveTo(X(-3.5),Y(0));for(let u=-3.5;u<=sw;u+=.04)x.lineTo(X(u),Y(f(u)));x.lineTo(X(sw),Y(0));x.closePath();const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,acc);g.addColorStop(1,'transparent');x.globalAlpha=.5;x.fillStyle=g;x.fill();x.globalAlpha=1;
x.beginPath();for(let u=-3.5;u<=3.5;u+=.04)x[u===-3.5?'moveTo':'lineTo'](X(u),Y(f(u)));x.strokeStyle=ink;x.lineWidth=2;x.stroke();
x.fillStyle=mut;x.font='10px IBM Plex Mono, monospace';x.textAlign='center';[-3,-2,-1,0,1,2,3].forEach(k=>{x.fillRect(X(k),Y(0),1,4);x.fillText(k?k+'σ':'μ',X(k),h-3)});x.fillRect(X(-3.5),Y(0),X(3.5)-X(-3.5),1);
x.strokeStyle=acc;x.lineWidth=1.5;x.setLineDash([3,3]);x.beginPath();x.moveTo(X(sw),Y(0));x.lineTo(X(sw),Y(f(sw))-6);x.stroke();x.setLineDash([]);
const cdf=u=>{let s=0;for(let z=-4;z<u;z+=.01)s+=f(z)*.01;return s/Math.sqrt(2*Math.PI)};x.fillStyle=acc;x.textAlign='left';x.font='600 12px IBM Plex Mono, monospace';x.fillText('P(Z < '+sw.toFixed(2)+') = '+(cdf(sw)*100).toFixed(1)+'%',4,14)}
requestAnimationFrame(draw)});

// ---- ribbons
run('ribbons',()=>{const XFLAKE='<svg class="xsf" viewBox="0 0 24 24" aria-hidden="true"><use href="#xm-flake"/></svg>',XSTAR='<svg class="xsf" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l2.6 7.4h7.8l-6.3 4.6 2.4 7.5L12 16.7l-6.5 4.6 2.4-7.5-6.3-4.6h7.8z" fill="currentColor"/></svg>',rib=(id,arr)=>{$(id).innerHTML=Array(2).fill(arr.map((a,k)=>'<span class="it"><span class="w'+(k%2?' o':'')+'">'+a[0]+'</span><span class="c">'+a[1]+'</span></span><span class="st">'+(XM.on?(k%2?XSTAR:XFLAKE):(k%2?'×':'+'))+'</span>').join('')).join('')};
rib('#tk',[['Excel','=XLOOKUP()'],['Light GBM','.fit()'],['Statistics','μ · σ · p&lt;0.05'],['DAX','CALCULATE()'],['Pie Charts','plt.pie()'],['SQL','GROUP BY'],['Power BI','.pbix'],['Python','df.groupby()']]);
rib('#tk2',[['Pivot Tables','Σ values'],['Regression','ŷ = βx + ε'],['Deep Learning','layers.Dense()'],['Time Intelligence','DATESYTD()'],['Probability','P(A|B)'],['Window Functions','OVER()'],['PostgreSQL','WITH cte AS'],['Machine Learning','.fit()']])});

// ---- the 365 register
run('heatmap',()=>{const hm=$('#hm');for(let n=0;n<365;n++){const e=document.createElement('i'),r=Math.abs(Math.sin(n*12.9898)*43758.5453)%1;if(r>.85)e.dataset.c='a';else if(r>.6)e.dataset.c='h';hm.appendChild(e)}
let started=0;const fill=()=>{if(started)return;started=1;let c=0;[...hm.children].forEach((e,k)=>setTimeout(()=>{e.className='on '+(e.dataset.c||'');$('#hmc').textContent=++c},RM?0:k*4))};
if('IntersectionObserver' in window)new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){fill();o.disconnect()}},{threshold:.2}).observe($('#videos'));else fill()});

// ---- tap the sky in the hero to add stars; the page fits a least-squares line through them
run('plot',()=>{const hero=$('.plotbox'),svg=$('#plot'),pad=$('#pad'),clr=$('#plotClear'),fo=$('#fitout'),G=24;let pts=[],touched=false;
function draw(fresh){const W=hero.offsetWidth,H=hero.offsetHeight;svg.setAttribute('viewBox','0 0 '+W+' '+H);let h='',out='';
 if(pts.length>1){const u=pts.map(p=>({x:p.x/G,y:(H-p.y)/G})),n=u.length,mx=u.reduce((s,p)=>s+p.x,0)/n,my=u.reduce((s,p)=>s+p.y,0)/n;let sxx=0,sxy=0,syy=0;
  u.forEach(p=>{sxx+=(p.x-mx)*(p.x-mx);sxy+=(p.x-mx)*(p.y-my);syy+=(p.y-my)*(p.y-my)});
  if(sxx>.05){const b=sxy/sxx,a=my-b*mx,r=syy>.05?sxy/Math.sqrt(sxx*syy):0,Y=px=>H-(a+b*px/G)*G;
   const xs=pts.map(p=>p.x),x0=Math.max(0,Math.min(...xs)-46),x1=Math.min(W,Math.max(...xs)+46);
   h+='<line class="fit" x1="'+x0.toFixed(1)+'" y1="'+Y(x0).toFixed(1)+'" x2="'+x1.toFixed(1)+'" y2="'+Y(x1).toFixed(1)+'"/>';
   out='y = '+b.toFixed(2)+'x '+(a<0?'−':'+')+' '+Math.abs(a).toFixed(1)+(n>2?'<br>r = '+r.toFixed(2)+',  n = '+n:'')}}
 pts.forEach((p,k)=>{const last=k===pts.length-1;h+='<g class="pt'+(fresh&&last?' new':'')+'" transform="translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+')"><path d="M0-10 2.3-2.3 10 0 2.3 2.3 0 10-2.3 2.3-10 0-2.3-2.3Z"/>'+(last&&p.u?'<text x="12" y="-10">('+Math.round(p.x/G)+', '+Math.round((H-p.y)/G)+')</text>':'')+'</g>'});
 if(touched&&pts.length===1)out='one star so far.<br>tap again';
 svg.innerHTML=h;fo.innerHTML=out;clr.hidden=!touched}
function seed(now){const pr=pad.getBoundingClientRect(),hr=hero.getBoundingClientRect();if(!pr.width||touched)return;pts=[];
 [[.14,.84],[.3,.6],[.47,.63],[.63,.36],[.8,.3]].forEach((q,k)=>{const add=()=>{if(touched)return;pts.push({x:pr.left-hr.left+pr.width*q[0],y:pr.top-hr.top+pr.height*q[1]});draw(!now)};now?add():setTimeout(add,k*240)})}
hero.addEventListener('click',e=>{if(e.target.closest('a,button,canvas,input,.timer,.fitout,h1 span,p'))return;if(String(getSelection()).length)return;
 const r=hero.getBoundingClientRect();if(!touched){touched=true;pts=[]}pts.push({x:e.clientX-r.left,y:e.clientY-r.top,u:1});if(pts.length>14)pts.shift();draw(true)});
clr.onclick=()=>{touched=false;pts=[];draw();seed(true)};
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{touched?draw():seed(true)},150)});
whenGo(()=>setTimeout(()=>seed(RM),RM?0:1900))});

// ---- sticky-note data tips
run('tips',()=>{const T=[[0,"COALESCE(col, 0) turns a dark NULL into a friendly zero."],[0,"XLOOKUP can look left. VLOOKUP never could."],[0,"df.describe() shows a whole dataset at a glance."],[0,"CALCULATE() is the DAX function that rewrites filter context."],[0,"ROW_NUMBER() OVER (PARTITION BY …) ranks rows without losing any of them."],[0,"When outliers show up, trust the median over the mean."],[0,"Ctrl + T turns an Excel range into a Table. Instant superpowers."],[0,"Use a CTE to break a monster query into small, friendly steps."],[0,"Clean your data before the stakeholders arrive, not after."],[1,"SELECT * on a 10-million-row table. Name your columns."],[1,"A JOIN with no ON clause. The rows multiply fast."],[1,"Merged cells in a dataset. Nobody can sort that."],[1,"Correlation ≠ causation. Keep it out of your report."],[1,"#DIV/0! hides in every empty denominator."]];
const b=$('#tip'),n=$('#note');let hd,last=-1;
b.onclick=()=>{let k;do k=Math.random()*T.length|0;while(k===last);last=k;n.classList.remove('on');void n.offsetWidth;
 n.innerHTML='<b class="'+(T[k][0]?'bad':'')+'">'+(T[k][0]?'Careful!':'Pro tip')+'</b>'+esc(T[k][1]);n.style.rotate=(Math.random()*5-2.5).toFixed(1)+'deg';n.classList.add('on');b.classList.remove('hint');
 clearTimeout(hd);hd=setTimeout(()=>n.classList.remove('on'),6500)};
setTimeout(()=>b.classList.add('hint'),3400);setTimeout(()=>b.classList.remove('hint'),9400)});

// ---- the membership globe: a line from home to every country where YouTube sells channel memberships.
//      Tap it to open it big, drag to spin it. Its settings are under "globe" in the EDIT ZONE.
run('globe',()=>{
const cfg=SITE.globe||{},D=Math.PI/180,TAU=Math.PI*2,rnd=Math.random;
const num=(v,d)=>isFinite(parseFloat(v))?parseFloat(v):d,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const homeFull=String(cfg.home||'Chhattisgarh, India').trim()||'Home',hla=num(cfg.lat,21.25),hlo=num(cfg.lon,81.63);
const vec=(la,lo)=>{const c=Math.cos(la*D);return [c*Math.sin(lo*D),Math.sin(la*D),c*Math.cos(lo*D)]},HV=vec(hla,hlo);

// Countries and regions where viewers can buy a channel membership.
// Source: YouTube Help, "Pricing for channel memberships" (support.google.com/youtube/answer/9355861), read on 14 November 2026.
// Not on YouTube's list, so they get no line: Pakistan, Bangladesh, Nepal, Sri Lanka, Russia, China and others.
// Each entry is  Country|latitude|longitude  and, for an extra city in the same country, |Label
const ALIAS={usa:'united states',us:'united states',america:'united states',uk:'united kingdom',britain:'united kingdom',england:'united kingdom',uae:'united arab emirates',turkiye:'turkey','türkiye':'turkey',korea:'south korea',czechia:'czech republic',bosnia:'bosnia & herzegovina',macedonia:'north macedonia'};
const skip=(cfg.skip||[]).map(s=>{s=String(s).trim().toLowerCase();return ALIAS[s]||s});
const P=('Algeria|36.75|3.06;American Samoa|-14.28|-170.7;Argentina|-34.6|-58.38;Aruba|12.52|-70.03;Australia|-33.87|151.21|Sydney, Australia;Australia|-37.81|144.96|Melbourne, Australia;Australia|-31.95|115.86|Perth, Australia;'
 +'Austria|48.21|16.37;Bahrain|26.22|50.58;Belarus|53.9|27.57;Belgium|50.85|4.35;Bermuda|32.3|-64.78;Bolivia|-16.5|-68.15;Bosnia & Herzegovina|43.86|18.41;Brazil|-23.55|-46.63|São Paulo, Brazil;Brazil|-22.91|-43.17|Rio de Janeiro, Brazil;'
 +'Bulgaria|42.7|23.32;Canada|43.65|-79.38|Toronto, Canada;Canada|49.28|-123.12|Vancouver, Canada;Cayman Islands|19.3|-81.38;Chile|-33.45|-70.67;Colombia|4.71|-74.07;Costa Rica|9.93|-84.08;Croatia|45.81|15.98;Cyprus|35.17|33.36;'
 +'Czech Republic|50.08|14.44;Denmark|55.68|12.57;Dominican Republic|18.47|-69.9;Ecuador|-0.18|-78.47;Egypt|30.04|31.24;El Salvador|13.69|-89.22;Estonia|59.44|24.75;Finland|60.17|24.94;France|48.86|2.35;French Guiana|4.92|-52.31;'
 +'French Polynesia|-17.54|-149.57;Germany|52.52|13.4;Greece|37.98|23.73;Guadeloupe|16.24|-61.53;Guam|13.44|144.79;Guatemala|14.63|-90.51;Honduras|14.07|-87.19;Hong Kong|22.32|114.17;Hungary|47.5|19.04;Iceland|64.15|-21.94;'
 +'India|28.61|77.21|Delhi, India;India|19.08|72.88|Mumbai, India;India|12.97|77.59|Bengaluru, India;India|17.39|78.49|Hyderabad, India;India|13.08|80.27|Chennai, India;India|22.57|88.36|Kolkata, India;India|18.52|73.86|Pune, India;'
 +'India|23.02|72.57|Ahmedabad, India;India|26.91|75.79|Jaipur, India;India|26.85|80.95|Lucknow, India;India|25.59|85.14|Patna, India;India|23.26|77.41|Bhopal, India;India|26.14|91.74|Guwahati, India;India|9.93|76.27|Kochi, India;'
 +'Indonesia|-6.21|106.85;Ireland|53.35|-6.26;Israel|32.09|34.78;Italy|41.9|12.5;Japan|35.68|139.69;Jordan|31.95|35.93;Kenya|-1.29|36.82;Kuwait|29.38|47.98;Latvia|56.95|24.11;Lebanon|33.89|35.5;Liechtenstein|47.14|9.52;'
 +'Lithuania|54.69|25.28;Luxembourg|49.61|6.13;Malaysia|3.14|101.69;Malta|35.9|14.51;Mexico|19.43|-99.13;Morocco|33.57|-7.59;Netherlands|52.37|4.9;New Zealand|-36.85|174.76;Nicaragua|12.11|-86.24;Nigeria|6.52|3.38;'
 +'North Macedonia|42|21.43;Northern Mariana Islands|15.18|145.75;Norway|59.91|10.75;Oman|23.59|58.41;Panama|8.98|-79.52;Papua New Guinea|-9.44|147.18;Paraguay|-25.26|-57.58;Peru|-12.05|-77.04;Philippines|14.6|120.98;'
 +'Poland|52.23|21.01;Portugal|38.72|-9.14;Puerto Rico|18.47|-66.11;Qatar|25.29|51.53;Romania|44.43|26.1;Saudi Arabia|24.71|46.68;Senegal|14.72|-17.47;Serbia|44.79|20.45;Singapore|1.35|103.82;Slovakia|48.15|17.11;'
 +'Slovenia|46.06|14.51;South Africa|-26.2|28.05;South Korea|37.57|126.98;Spain|40.42|-3.7;Sweden|59.33|18.07;Switzerland|47.38|8.54;Taiwan|25.03|121.57;Thailand|13.76|100.5;Turkey|41.01|28.98;'
 +'Turks and Caicos Islands|21.69|-71.8;U.S. Virgin Islands|18.34|-64.93;Uganda|0.35|32.58;Ukraine|50.45|30.52;United Arab Emirates|25.2|55.27;United Kingdom|51.51|-0.13;United States|40.71|-74.01|New York, USA;'
 +'United States|37.77|-122.42|San Francisco, USA;United States|41.88|-87.63|Chicago, USA;United States|29.76|-95.37|Houston, USA;Uruguay|-34.9|-56.16;Vietnam|10.82|106.63')
 .split(';').map(s=>{const a=s.split('|'),v=vec(+a[1],+a[2]);return {c:a[0],l:a[3]||a[0],v,km:Math.round(Math.acos(clamp(v[0]*HV[0]+v[1]*HV[1]+v[2]*HV[2],-1,1))*637.1)*10}})
 .filter(p=>skip.indexOf(p.c.toLowerCase())<0);
const N=new Set(P.map(p=>p.c)).size;

// the words around the globe
$('#reachRows').textContent=N+' rows';$('#reachFrom').textContent='taught from '+homeFull;$('#reachHome').textContent=homeFull;
$('#gmHome').textContent=homeFull;$('#gmTitle').textContent=homeFull+' to the world';$('#gmCount').textContent=N+' locations';
// {dates} in the line: the same day last month up to yesterday, worked out in IST
const nI=new Date(Date.now()+OFF),yI=nI.getUTCFullYear(),mI=nI.getUTCMonth(),dI=nI.getUTCDate(),
 dFrom=new Date(Date.UTC(yI,mI-1,Math.min(dI,new Date(Date.UTC(yI,mI,0)).getUTCDate()))),dTo=new Date(Date.UTC(yI,mI,dI-1)),dm=d=>d.getUTCDate()+' '+MON[d.getUTCMonth()].slice(0,3);
const line=String(cfg.line==null?'':cfg.line).replace(/\{dates\}/gi,dm(dFrom)+' to '+dm(dTo)).trim(),lm=line.match(/^(\S*\d\S*)\s+(.+)$/);
$('#reachN').innerHTML=(line?'<div>'+(lm?'<b>'+esc(lm[1])+'</b><span>'+esc(lm[2])+'</span>':'<span style="font-size:1.15rem;font-weight:650;color:var(--head);max-width:22ch">'+esc(line)+'</span>')+'</div>':'')
 +'<div><b>'+N+'</b><span>locations from where you can join</span></div>';

// The land: a 360 x 180 grid (1 degree squares) stored as run lengths. It was drawn for this page, so no map file has to load.
const LAND='_nCHvJZIfiJdCyB2IaC0BiBEqCFiFXFyBcPmCJhFUC2BdLsCGlFOE3BgBGzCDkEGDDJDEBELIzB0DPkEKDFFNTqBtCDbZYM4CDGDUKXmBrCDcbYK4CHQECGBMUkBrCCahBHGqDHBVCEBPTiBqCENECFCvBLG5CEDUCDERRhBqCFKGBIBvBBUwBNTCJQGEF'
 +'TOgBsBJYBLGB2CjBcBRCPDIGDELPcpBQbEDGBpDBDKzBCEDCHJDFGIObqBXEDFDBSBvDK0CIJKXtBbDDBuEFrBDlBJLIURCccBBBxEDtBDhBBEFKCDJQNKaLCKFsEFCHuCBGDNNNQJZKDLCtETpCDGIIOKTEaMC9EQ2BBSOBICRIwBMD-EPzBDTPHWHvBM'
 +'EpECPUQC1BQIYDwBNEJB8DGKaJCBKuBQJDClCOFjEFEkBGQsBQP6BCJDCGH2DQFnBDBCQrBPQ4BELBCFFBB0DRGlBCXvBLQ3BEKDCDF2DRHiBDaxBHS2BEKGH0DSIiCxBCWxBDCEIDBBD4DTHhCCBfBQDXuBECEGnEBBNEkCBCeBQDXuBEBHCrENDpCeBQ'
 +'BXvBBEGCqEBBNCqClCBCzBECsEBC5C8BJE0BBBtEBC7C9BFGwBxECB8CjBFUGGyBuEDB9C8BDB6BnBBMD2CDC8ClBBCDV7BfDCCKG1CiDkBCDCOBD-BOCOFBDJE1CGC8CkBBEBMEB4BGBJDECNLID0CGF5ClBBGBJ-BMGBBEDKNHFuCJE8C2B9BMJEDKCF'
 +'FIEtCKB_CyBhCKHCFDBFCYDkCBHLC-CyBhCJICGBDDDYDiCCCCDMC-CxBiCJQBEDDWFgCHEKD_CwBiCIODFCEXEkCEDJDhDuBmCCFKSCB6CEEGFiDuBlCRNCHBC0CGDEIjDsBlCSZ0CLGpDnBnCUX2CJEtDlBnCYFEL2CJCvDkBnCaEHEBC4CIBxDCBgBn'
 +'CkE6DCBTBEFDnC6BCoC7DCBQNDkC9BCnC7DDBOODiCwBBODlC-DBCNPCiCwBCOEBC_BgEBCMQBhCyBCPDBC9BhECCLxCzBCPCDKzBCC_DBDJyC0BCVJxBDCkEIOG9B1BDVJuBFBmEIICHE7B2BCUKUDUuEJGEJD6B2BDTOOFPhDByBJFEOE1B1BERPNHND'
 +'CxEJBGKBEECByB2BDQQLKMDBLBoEOoC3BDORKLNNCrELnC4BEKUJMOMCwEKjC5BDJWHRLLCyEJiC6BCHYGSLLDzEHiC7BBEbGSLLBBC1EDjC8BgBFSCBIlFCKF1B8BFCYFSCDGNE0EDHKCCvBiCZESBFELBCCBB1EDCBDEBKvBhCZDBBRBGCLBGB2EEBTv'
 +'B_BbBCBRCRBFD5EBCTvB-BeCRCVF7EVuB8BfCSCOCGC8EYsBKFsBzBDMEkFarBBNqBwBCCDLEkFb9BlBxBDCDJFkFc8BkBzBEBCHHjFd8BjB2BDBBFKFBCC3Ee7BjB3BEGJDECC2EhB5BXCJ5BEFJhFkB2BXCI7BDGHCEIDxEmB1Bf8BEFHCDKDBFqEqBy'
 +'Bd-BEFCBCDBBCFCCMnEsBwBd_BDNEMKGB_DuBvBbhCCgBIDD_DuBvBbiCDeKkEtBwBbiCIYKlEsBwBbpCKPGCClErBxBbrDDkEqByBatDBkEpBzBblDBsEnBzBcIBxCGFCrEnBzBcHCwCGFDsElBzBdHCrCDBHFDtEkBzBdFFqCMEEuEiBzBcEGqCODFuE'
 +'hBzBaGGoCYfBvDgBzBZHFpCZvEe1BXIFoCbuEe1BWJFkCgBPB9Dd3BVIFjCjBPB8Dd3BVIFiClBqEa7BWIEiClBqEY-BUJDjCmBpEX_BSMBjCoBoEX_BSwCoBoEXgCRxCnBoEWhCQyCoBnEVjCPzCnBnEVjCO0CmBnEVlCM1CmBnEUmCL3CKISoETnCJ4C'
 +'JLRoESpCD9CEQBBOoEQjGNWBxDQkGLYBvDRlGKYCuDQoGCBCbEsDMsHDtDMtHCtDJyGDYCBBuDKxGDXDwDJzGCVExDJpHExDIqHEyDIrHCyDK-KJ_KIgLIhLGID3KHjLFlLFkLDtlDEhLFiLFuDHfeGQ6EGqDTRhCyEGnDeEtCqEJ0CnEhEM3BpF6DOwB2'
 +'FsDWsB6F3CrBpB8F9BlCnB9F1BwCjB_FvB5CdjGkBsDRoGOgnE';
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',M=new Uint8Array(64800);
{let p=0,v=0,sh=0,on=0;for(let i=0;i<LAND.length;i++){const d=AB.indexOf(LAND[i]);v|=(d&31)<<sh;if(d&32)sh+=5;else{if(on)M.fill(1,p,p+v);p+=v;on^=1;v=0;sh=0}}}
const dl=[];
for(let la=-89.2,row=0;la<89.5;la+=1.55,row++){const n=Math.max(1,Math.round(360*Math.cos(la*D)/1.55));
 for(let k=0;k<n;k++){const lo=-180+360*(k+(row&1?.5:0))/n;if(M[Math.min(179,Math.floor(90-la))*360+Math.min(359,Math.floor(lo+180))]){const v=vec(la,lo);dl.push(v[0],v[1],v[2])}}}
const DOT=new Float32Array(dl),ND=DOT.length/3;

const TH={dark:{glow:'96,126,255',ga:.5,s0:'#2437a6',s1:'#101b60',s2:'#070c30',dot:'#b9c8ff',arc:'255,228,92',head:'#fff',home:'#ff6b5e',core:'#ffe45c',txt:'#f3f6ff',halo:'rgba(6,10,34,.82)',rim:'rgba(143,167,255,.55)'},
 light:{glow:'26,59,214',ga:.26,s0:'#ffffff',s1:'#eef1ff',s2:'#cdd6ff',dot:'#1a3bd6',arc:'220,47,38',head:'#1a3bd6',home:'#dc2f26',core:'#ffe85a',txt:'#151f63',halo:'rgba(255,255,255,.88)',rim:'rgba(26,59,214,.5)'}};
if(XM.on){TH.dark={glow:'130,180,255',ga:.36,s0:'#2b5aa6',s1:'#143066',s2:'#08183a',dot:'#eaf2ff',arc:'255,214,90',head:'#fff',home:'#ff5b5b',core:'#ffd24a',txt:'#f3f6ff',halo:'rgba(4,11,28,.85)',rim:'rgba(200,225,255,.5)'};
 TH.light={glow:'15,106,65',ga:.16,s0:'#ffffff',s1:'#e6f1ff',s2:'#bcd2f0',dot:'#0f6a41',arc:'211,35,43',head:'#0f6a41',home:'#d3232b',core:'#f6c443',txt:'#13223a',halo:'rgba(255,255,255,.9)',rim:'rgba(15,106,65,.45)'}}   // Christmas colours for the globe
let C=TH.dark;const theme=()=>{C=TH[document.documentElement.dataset.theme==='dark'?'dark':'light']};

// view: centre longitude (ry) and latitude (rx) in radians, drag momentum, the animation clock, and what is on the globe right now
let ry=(hlo-24)*D,rx=.33,vy=0,vx=0,drag=false,dragged=false,idle=0,T=0,last=0,next=200,open=false,closing=0,vis=false,back=null;
const arcs=[],rips=[],labs=[],feed=[];let feedAt=-9e9;
const small={cv:$('#globe'),big:false},large={cv:$('#gmCv'),big:true};small.x=small.cv.getContext('2d');large.x=large.cv.getContext('2d');
const gm=$('#gm'),st=$('#gmStage'),btn=$('#globeBtn');

const front=p=>{const z1=p.v[0]*Math.sin(ry)+p.v[2]*Math.cos(ry);return p.v[1]*Math.sin(rx)+z1*Math.cos(rx)>-.05};
// choose a place that has no line right now, mostly from the side of the globe that faces the viewer
function pick(){const free=P.filter(p=>!p.on);if(!free.length)return null;const f=free.filter(front),b=free.filter(p=>!front(p)),pool=f.length&&(rnd()<.8||!b.length)?f:b;return pool[rnd()*pool.length|0]}
// one line: a great-circle path from home to the place, lifted off the surface in the middle
function mkArc(p,still){if(!p)return null;const d=Math.acos(clamp(HV[0]*p.v[0]+HV[1]*p.v[1]+HV[2]*p.v[2],-1,1));if(d<.02||d>3.1)return null;
 const n=Math.max(10,Math.ceil(d/.045)),h=.045+.3*d/Math.PI,s=Math.sin(d),pts=new Float32Array((n+1)*3);
 for(let i=0;i<=n;i++){const t=i/n,a=Math.sin((1-t)*d)/s,b=Math.sin(t*d)/s,r=1+h*Math.sin(Math.PI*t);
  pts[i*3]=(a*HV[0]+b*p.v[0])*r;pts[i*3+1]=(a*HV[1]+b*p.v[1])*r;pts[i*3+2]=(a*HV[2]+b*p.v[2])*r}
 p.on=true;return {p,pts,n,still:!!still,t0:T,dur:650+1500*d/Math.PI,hold:3200,out:500+800*d/Math.PI,hit:false}}
function showFeed(fresh){const n=innerWidth<=860?4:6;$('#gmFeed').innerHTML=feed.slice(0,n).map((p,i)=>'<li'+(fresh&&!i?' class="new"':'')+'><i></i><span>'+esc(p.l)+'</span><em>'+p.km.toLocaleString('en-US')+' km</em></li>').join('')}
// when a line lands: a ring, sometimes its name (not for places right next to home, and never more names than fit), and one new row in the list about once a second
function landed(a){a.hit=true;if(!a.still)rips.push({v:a.p.v,t0:T});if(a.p.km>=720&&labs.length<(open?7:4))labs.push({p:a.p,t0:T,still:a.still});
 if((a.still||T-feedAt>1100)&&feed.indexOf(a.p)<0){feedAt=T;feed.unshift(a.p);if(feed.length>6)feed.pop();if(open)showFeed(!a.still)}}

function step(dt){
 if(!drag){
  if(vy||vx){ry+=vy*dt;rx+=vx*dt;const k=Math.pow(.92,dt/16);vy*=k;vx*=k;if(Math.abs(vy)+Math.abs(vx)<2e-6)vy=vx=0}
  // turn slowly by itself, and a little faster while home is round the back, so home is in view most of the time
  if(T>idle){ry-=6.2e-5*(1+2.6*(1-Math.cos(ry-hlo*D))/2)*dt;rx+=(.33-rx)*Math.min(1,dt*.0007)}}
 rx=clamp(rx,-1.25,1.25);
 // keep about 50 lines in the air in the big view and 36 in the page (change these two numbers for more or fewer)
 if(P.length&&T>=next&&arcs.length<(open?50:36)){const a=mkArc(pick());if(a)arcs.push(a);next=T+(open?85:125)*(.7+rnd()*.6)}}

// Christmas: the globe sits in a snow globe on a wooden base. Spin it and the snow swirls.
const SG={make(v){const n=v.big?130:72,a=[];for(let i=0;i<n;i++){const r=Math.sqrt(rnd())*.88,an=rnd()*TAU;a.push({u:Math.cos(an)*r,w:Math.sin(an)*r,s:.6+rnd()*1.1,f:.00005+rnd()*.00006,p:rnd()*TAU,b:rnd()<.42,vu:0,vw:0})}v.fl=a},
 step(v){if(!v.fl)SG.make(v);const dt=Math.min(50,T-(v.lt==null?T:v.lt));v.lt=T;if(!dt)return;
  const sw=Math.min(3,(Math.abs(vy)+Math.abs(vx))*1100+(drag?1.6:0)),kk=Math.min(1,dt*.004);
  for(const f of v.fl){f.vu+=(-f.w*sw*.0007-f.vu)*kk;f.vw+=(f.u*sw*.0007-sw*.00022-f.vw)*kk;
   f.u+=(f.vu+Math.sin(T*.0011+f.p)*.000012)*dt;f.w+=(f.vw+f.f)*dt;const q=f.u*f.u+f.w*f.w;
   if(f.w>.56&&sw<.15){f.u=(rnd()-.5)*1.2;f.w=-.55-rnd()*.25}
   else if(q>.8){const m=.89/Math.sqrt(q);f.u*=m;f.w*=m;f.vu*=-.3;f.vw*=-.3}}},
 snow(v,o,G,back){const x=v.x;x.fillStyle=C===TH.dark?'#ffffff':'#8fa5cf';
  for(const f of v.fl){if(f.b!==back)continue;x.globalAlpha=back?.45:.9;x.beginPath();x.arc(o+f.u*G,o+f.w*G,f.s*G*(v.big?.011:.0125),0,TAU);x.fill()}x.globalAlpha=1},
 back(v,o,R){const x=v.x,G=R*1.24,dark=C===TH.dark;SG.step(v);
  const g=x.createRadialGradient(o-G*.3,o-G*.35,G*.1,o,o,G);g.addColorStop(0,dark?'rgba(170,205,255,.05)':'rgba(255,255,255,.4)');g.addColorStop(1,dark?'rgba(170,205,255,.17)':'rgba(190,212,245,.5)');
  x.fillStyle=g;x.beginPath();x.arc(o,o,G,0,TAU);x.fill();SG.snow(v,o,G,true)},
 front(v,o,R){const x=v.x,G=R*1.24,dark=C===TH.dark;SG.snow(v,o,G,false);
  // the snow that has settled at the bottom
  let g=x.createLinearGradient(0,o+G*.55,0,o+G);g.addColorStop(0,dark?'#f4f8ff':'#ffffff');g.addColorStop(1,dark?'#b9cbe6':'#d3e0f2');
  const py=o+G*.6,hw=G*.8;x.fillStyle=g;x.beginPath();x.moveTo(o-hw,py);for(let i=1;i<=8;i++){const xx=o-hw+hw*2*i/8;x.quadraticCurveTo(xx-hw/8,py-G*(i%2?.05:.02),xx,py)}x.arc(o,o,G*.995,.6435,Math.PI-.6435);x.closePath();x.fill();
  // the glass, and the light on it
  x.lineCap='round';x.strokeStyle=dark?'rgba(215,232,255,.5)':'rgba(15,77,50,.38)';x.lineWidth=1.4;x.beginPath();x.arc(o,o,G,0,TAU);x.stroke();
  g=x.createLinearGradient(o-G,o-G,o-G*.2,o-G*.2);g.addColorStop(0,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');x.strokeStyle=g;
  x.lineWidth=G*.05;x.beginPath();x.arc(o,o,G*.87,Math.PI*1.07,Math.PI*1.36);x.stroke();
  x.lineWidth=G*.024;x.beginPath();x.arc(o,o,G*.87,Math.PI*1.41,Math.PI*1.49);x.stroke();
  x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=G*.03;x.beginPath();x.arc(o,o,G*.9,Math.PI*.1,Math.PI*.3);x.stroke();
  // the wooden base, two gold bands and a small plaque
  const bt=o+G*.8,bb=o+G*1.36,tw=G*.68,bw=G*.93,rr=G*.06,X=y=>o-(tw+(bw-tw)*(y-bt)/(bb-bt));
  x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(o,bb+1,bw*1.04,G*.05,0,0,TAU);x.fill();
  g=x.createLinearGradient(o-bw,0,o+bw,0);g.addColorStop(0,'#3b1a08');g.addColorStop(.28,'#7a3e1a');g.addColorStop(.5,'#96532a');g.addColorStop(1,'#3b1a08');
  x.fillStyle=g;x.beginPath();x.moveTo(o-tw,bt);x.lineTo(o+tw,bt);x.lineTo(o+bw,bb-rr);x.quadraticCurveTo(o+bw,bb,o+bw-rr,bb);x.lineTo(o-bw+rr,bb);x.quadraticCurveTo(o-bw,bb,o-bw,bb-rr);x.closePath();x.fill();
  g=x.createLinearGradient(o-bw,0,o+bw,0);g.addColorStop(0,'#7a5404');g.addColorStop(.35,'#f9de86');g.addColorStop(.6,'#d9a72a');g.addColorStop(1,'#7a5404');x.fillStyle=g;
  const band=(y1,y2)=>{x.beginPath();x.moveTo(X(y1),y1);x.lineTo(2*o-X(y1),y1);x.lineTo(2*o-X(y2),y2);x.lineTo(X(y2),y2);x.closePath();x.fill()};
  band(bt,bt+G*.065);band(bb-G*.1,bb-G*.065);
  const pw=G*.74,ph=G*.17,px=o-pw/2,pq=(bt+bb)/2-ph/2+G*.01;x.beginPath();if(x.roundRect)x.roundRect(px,pq,pw,ph,ph*.25);else x.rect(px,pq,pw,ph);x.fill();
  x.fillStyle='#4a3000';x.font='700 '+Math.max(8,G*.078).toFixed(1)+'px "IBM Plex Mono", ui-monospace, monospace';x.textAlign='center';x.textBaseline='middle';x.fillText('classeswithme',o,pq+ph/2+.5);x.globalAlpha=1}};

function paint(v){const x=v.x,S=v.S,R=v.R,o=S/2,big=v.big,cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx),lw=big?1.7:1.25;
 x.setTransform(v.d,0,0,v.d,0,0);x.clearRect(0,0,S,S);
 if(XM.on){x.setTransform(v.d,0,0,v.d,0,-v.sh*v.d);SG.back(v,o,R)}   // Christmas: room for the base
 // glow round the edge, then the ball itself
 let g=x.createRadialGradient(o,o,R*.86,o,o,R*1.28);g.addColorStop(0,'rgba('+C.glow+','+C.ga+')');g.addColorStop(.4,'rgba('+C.glow+','+(C.ga*.3).toFixed(3)+')');g.addColorStop(1,'rgba('+C.glow+',0)');
 x.fillStyle=g;x.beginPath();x.arc(o,o,R*1.28,0,TAU);x.fill();
 g=x.createRadialGradient(o-R*.42,o-R*.46,R*.04,o,o,R*1.03);g.addColorStop(0,C.s0);g.addColorStop(.55,C.s1);g.addColorStop(1,C.s2);
 x.fillStyle=g;x.beginPath();x.arc(o,o,R,0,TAU);x.fill();
 // land dots, lit from the top left, in five brightness steps
 const B=[new Path2D,new Path2D,new Path2D,new Path2D,new Path2D],dr=R*.0078+.25;
 for(let i=0;i<ND;i++){const X=DOT[i*3],Y=DOT[i*3+1],Z=DOT[i*3+2],z1=X*sy+Z*cy,z2=Y*sx+z1*cx;if(z2<=.02)continue;
  const x1=X*cy-Z*sy,y2=Y*cx-z1*sx,f=(.3+.7*Math.max(0,-.45*x1+.55*y2+.7*z2))*Math.min(1,z2*5),b=B[Math.min(4,f*5|0)],px=o+R*x1,py=o-R*y2,r=dr*(.55+.45*z2);
  b.moveTo(px+r,py);b.arc(px,py,r,0,TAU)}
 x.fillStyle=C.dot;for(let k=0;k<5;k++){x.globalAlpha=[.2,.36,.56,.78,1][k];x.fill(B[k])}
 x.globalAlpha=1;x.strokeStyle=C.rim;x.lineWidth=1;x.beginPath();x.arc(o,o,R,0,TAU);x.stroke();
 // the lines
 x.lineCap='round';x.lineJoin='round';
 for(let k=arcs.length-1;k>=0;k--){const a=arcs[k],e=a.still?1:(T-a.t0)/a.dur,he=ease(clamp(e,0,1)),q=a.still?0:ease(clamp((T-a.t0-a.dur-a.hold)/a.out,0,1));
  if(e>=1&&!a.hit)landed(a);
  if(q>=1){a.p.on=false;arcs.splice(k,1);continue}
  const i0=q*a.n,i1=he*a.n,pt=a.pts;let pen=false,any=false,fx=0,fy=0,lx=0,ly=0,hx=0,hy=0,hv=false;x.beginPath();
  for(let i=Math.floor(i0);i<=a.n+1;i++){const t=clamp(i,i0,i1),j=Math.min(a.n-1,Math.floor(t)),f=t-j,X=pt[j*3]+(pt[j*3+3]-pt[j*3])*f,Y=pt[j*3+1]+(pt[j*3+4]-pt[j*3+1])*f,Z=pt[j*3+2]+(pt[j*3+5]-pt[j*3+2])*f,
    z1=X*sy+Z*cy,x1=X*cy-Z*sy,y2=Y*cx-z1*sx,z2=Y*sx+z1*cx,px=o+R*x1,py=o-R*y2,ok=z2>0||x1*x1+y2*y2>1;
   if(ok){if(pen)x.lineTo(px,py);else x.moveTo(px,py);if(!any){fx=px;fy=py;any=true}lx=px;ly=py}
   pen=ok;if(t>=i1){hx=px;hy=py;hv=ok;break}}
  if(any&&Math.abs(lx-fx)+Math.abs(ly-fy)>1){const gr=x.createLinearGradient(fx,fy,lx,ly);gr.addColorStop(0,'rgba('+C.arc+',.24)');gr.addColorStop(1,'rgba('+C.arc+',1)');
   x.strokeStyle=gr;if(he<1){x.globalAlpha=.2;x.lineWidth=lw*3.4;x.stroke()}   // a soft glow only while the line is still flying
   x.globalAlpha=1-q*.35;x.lineWidth=lw;x.stroke()}
  if(hv){if(he<1){x.globalAlpha=.3;x.fillStyle='rgb('+C.arc+')';x.beginPath();x.arc(hx,hy,lw*3.2,0,TAU);x.fill();x.globalAlpha=1;x.fillStyle=C.head;x.beginPath();x.arc(hx,hy,lw*1.3,0,TAU);x.fill()}
   else{x.globalAlpha=1-q;x.fillStyle='rgb('+C.arc+')';x.beginPath();x.arc(hx,hy,lw*1.6,0,TAU);x.fill()}}
  x.globalAlpha=1}
 // a ring where each line lands
 for(let k=rips.length-1;k>=0;k--){const r=rips[k],ag=(T-r.t0)/1100;if(ag>=1){rips.splice(k,1);continue}
  const X=r.v[0],Y=r.v[1],Z=r.v[2],z1=X*sy+Z*cy,z2=Y*sx+z1*cx;if(z2<.05)continue;
  x.strokeStyle='rgba('+C.arc+','+((1-ag)*.9).toFixed(3)+')';x.lineWidth=lw;x.beginPath();x.arc(o+R*(X*cy-Z*sy),o-R*(Y*cx-z1*sx),R*(.012+.075*ag),0,TAU);x.stroke()}
 // names. Home's name is placed first, then the newest landings; a name that would cover another one is left out
 const fsL=Math.round(clamp(R*.04,11,13)),fsH=Math.round(clamp(R*.058,14,19)),box=[],fL='600 '+fsL+'px "IBM Plex Mono", ui-monospace, Menlo, monospace',fH='700 '+fsH+'px Kalam, "Bradley Hand", "Segoe Print", cursive';
 const hz1=HV[0]*sy+HV[2]*cy,hz=HV[1]*sx+hz1*cx,hpx=o+R*(HV[0]*cy-HV[2]*sy),hpy=o-R*(HV[1]*cx-hz1*sx),hleft=hpx>o+R*.3,htx=hpx+(hleft?-12:12),hty=hpy+fsH*.75+2;
 x.textBaseline='middle';
 if(hz>.03){x.font=fH;const w=x.measureText(homeFull).width;box.push([(hleft?htx-w:htx)-4,hty-fsH*.7,(hleft?htx:htx+w)+4,hty+fsH*.7],[hpx-10,hpy-10,hpx+10,hpy+10])}
 x.font=fL;x.lineWidth=3.5;x.strokeStyle=C.halo;x.fillStyle=C.txt;
 for(let k=labs.length-1;k>=0;k--){const l=labs[k],ag=l.still?.5:(T-l.t0)/2600;if(ag>=1){labs.splice(k,1);continue}
  const X=l.p.v[0],Y=l.p.v[1],Z=l.p.v[2],z1=X*sy+Z*cy,z2=Y*sx+z1*cx;if(z2<.12)continue;
  const px=o+R*(X*cy-Z*sy),py=o-R*(Y*cx-z1*sx),left=px>o+R*.35,tx=px+(left?-9:9),ty=py-9,w=x.measureText(l.p.l).width,a=(left?tx-w:tx)-3,b=ty-fsL*.75,c=(left?tx:tx+w)+3,d=ty+fsL*.75;
  if(box.some(r=>a<r[2]&&c>r[0]&&b<r[3]&&d>r[1]))continue;
  box.push([a,b,c,d]);x.globalAlpha=l.still?1:Math.min(1,ag*7)*Math.min(1,(1-ag)*4);x.textAlign=left?'right':'left';x.strokeText(l.p.l,tx,ty);x.fillText(l.p.l,tx,ty)}
 x.globalAlpha=1;
 // home: two pulsing rings, the dot, the name
 if(hz>.03){
  if(!RM)for(let k=0;k<2;k++){const ph=(T/1700+k*.5)%1;x.strokeStyle=C.home;x.globalAlpha=(1-ph)*.85;x.lineWidth=lw;x.beginPath();x.arc(hpx,hpy,R*(.02+.085*ph),0,TAU);x.stroke()}
  x.globalAlpha=1;x.fillStyle=C.core;x.strokeStyle=C.home;x.lineWidth=big?2.5:2;x.beginPath();x.arc(hpx,hpy,R*.016+2.2,0,TAU);x.fill();x.stroke();
  x.font=fH;x.textAlign=hleft?'right':'left';x.lineWidth=4;x.strokeStyle=C.halo;x.fillStyle=C.txt;x.strokeText(homeFull,htx,hty);x.fillText(homeFull,htx,hty)}
 if(XM.on)SG.front(v,o,R)}

const fit=v=>{const s=v.cv.clientWidth;if(!s)return false;const d=Math.min(devicePixelRatio||1,2);if(v.S!==s||v.d!==d){v.S=s;v.d=d;v.cv.width=v.cv.height=Math.round(s*d);v.R=s*(XM.on?.33:.39);v.sh=XM.on?s*.07:0}return true};
const cur=()=>open?large:vis?small:null;
const still=()=>{const v=cur();if(v&&fit(v))paint(v)};          // draw one frame (used when motion is switched off on the device)
function frame(t){requestAnimationFrame(frame);const v=cur();if(document.hidden||!v||document.body.classList.contains("hushed")){last=0;return}if(!drag&&t-last<(open?34:60))return;
 const dt=last?Math.min(50,t-last):16;last=t;T+=dt;step(dt);if(fit(v))paint(v)}

// drag to spin (a tap that does not move is left alone, so it can open the globe)
function grab(el,v){let id=null,x0=0,y0=0,px=0,py=0,pt=0,mv=false;
 el.addEventListener('pointerdown',e=>{if(e.button)return;id=e.pointerId;x0=px=e.clientX;y0=py=e.clientY;pt=performance.now();mv=false});
 el.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;
  if(!mv){if(Math.hypot(e.clientX-x0,e.clientY-y0)<6)return;mv=drag=true;vy=vx=0;el.classList.add('drag');try{el.setPointerCapture(id)}catch(_){}}
  const now=performance.now(),k=1/(v.R||150),dt=Math.max(4,now-pt),dx=e.clientX-px,dy=e.clientY-py;pt=now;px=e.clientX;py=e.clientY;
  ry-=dx*k;rx=clamp(rx+dy*k,-1.25,1.25);vy=clamp(-dx*k/dt,-.0035,.0035);vx=clamp(dy*k/dt,-.0035,.0035);if(RM)still()});
 const end=e=>{if(e.pointerId!==id)return;id=null;el.classList.remove('drag');if(!mv)return;drag=false;idle=T+2600;if(performance.now()-pt>80)vy=vx=0;dragged=true;setTimeout(()=>{dragged=false},0)};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}
grab(btn,small);grab(st,large);

// tap: the globe grows out of its place on the page and comes to the front. Esc, the cross, or a tap outside sends it back.
const fly=()=>{const r=btn.getBoundingClientRect(),m=st.getBoundingClientRect();return 'translate('+(r.left+r.width/2-m.left-m.width/2).toFixed(1)+'px,'+(r.top+r.height/2-m.top-m.height/2).toFixed(1)+'px) scale('+(r.width/m.width).toFixed(4)+')'};
function openG(){if(open)return;back=document.activeElement;open=true;last=0;gm.classList.add('on');showFeed(false);
 if(!RM){st.style.transition='none';st.style.transform='none';st.style.transform=fly();void st.offsetWidth;st.style.transition='';st.style.transform=''}
 btn.classList.add('away');document.documentElement.style.overflow='hidden';setTimeout(()=>$('#gmX').focus({preventScroll:true}),80);if(RM)still()}
function closeG(){if(!open||closing)return;document.documentElement.style.overflow='';gm.classList.remove('on');if(!RM)st.style.transform=fly();
 closing=setTimeout(()=>{closing=0;open=false;last=0;btn.classList.remove('away');st.style.transition='none';st.style.transform='';void st.offsetWidth;st.style.transition='';while(labs.length>3)labs.shift();if(RM)still()},RM?0:430);
 if(back&&back.focus)back.focus({preventScroll:true})}
btn.addEventListener('click',e=>{if(dragged){e.preventDefault();return}openG()});
$('#gmX').addEventListener('click',closeG);
gm.addEventListener('click',e=>{if(e.target===gm||e.target.classList.contains('gm-in'))closeG()});
addEventListener('keydown',e=>{if(!open)return;
 if(e.key==='Escape'){e.preventDefault();closeG()}
 else if(e.key==='Tab'){const f=[...gm.querySelectorAll('button,a[href]')],i=f.indexOf(document.activeElement);if(e.shiftKey?i<=0:i<0||i===f.length-1){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}});

theme();
new MutationObserver(()=>{theme();if(RM)still()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
if('IntersectionObserver' in window)new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(RM)still()},{rootMargin:'0px'}).observe(btn);else vis=true;
if(RM){ // no movement wanted: show a handful of finished lines instead, still draggable
 ['United States','United Kingdom','Germany','United Arab Emirates','Australia','Japan','South Africa'].forEach(c=>{const p=P.find(q=>q.c===c),a=p&&mkArc(p,true);if(a)arcs.push(a)});
 addEventListener('resize',still);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(still);still()}
else requestAnimationFrame(frame)});

// ---- thank-you card. It shows only the real members listed under "thanks" (# 4 of the EDIT ZONE); with no fresh lines there is no card.
//      A line is  "username | plan | date time"  (IST). The "... ago" text is worked out from that time.
run('thanks',()=>{const el=$('#ty'),list=Array.isArray(SITE.thanks)?SITE.thanks:[];if(!list.length)return;
const secs=Math.min(30,Math.max(1.5,parseFloat(SITE.thanksSeconds)||2));
// A name typed with stars is shown exactly as typed. A name typed in full is hidden here as a safety net (Amit -> A***t, rex2231 -> r***x2231).
const mask=n=>{n=String(n==null?'':n).trim().replace(/^@/,'');if(n.indexOf('*')>=0)return n;const c=Array.from(n.split(/\s+/)[0]||'');if(!c.length)return '';
 if(c.length<3)return c[0]+'***';let i=c.length-1;while(i>1&&/\d/.test(c[i]))i--;return c[0]+'***'+c.slice(Math.max(i,2)).join('')};
const when=s=>{const m=String(s==null?'':s).match(/(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T]+(\d{1,2}):(\d{2}))?/);if(!m)return null;
 return {t:Date.UTC(+m[1],m[2]-1,+m[3],m[4]==null?0:+m[4],m[4]==null?0:+m[5])-OFF,day:m[4]==null}};   // the time is read as IST
const ago=o=>{const ms=Date.now()-o.t;if(o.day)return ms<864e5?'today':'yesterday';const m=Math.floor(ms/6e4);if(m<1)return 'just now';if(m<60)return m+(m===1?' min ago':' mins ago');
 const h=Math.floor(m/60);return h<24?h+(h===1?' hour ago':' hours ago'):'1 day ago'};
const read=o=>{let n,p,w;if(typeof o==='string'){const a=o.split('|');n=a[0];p=a[1];w=a[2]}else if(o){n=o.name;p=o.plan;w=o.when}
 const t=when(w);p=String(p==null?'':p).trim();return t&&{n:mask(n),p:p.charAt(0).toUpperCase()+p.slice(1),t:t.t,day:t.day}};
// only lines from the last 2 days, newest first; a date in the future is ignored
const fresh=()=>list.map(read).filter(o=>o&&o.n&&Date.now()>=o.t&&Date.now()-o.t<1728e5).sort((a,b)=>b.t-a.t);
el.innerHTML='<div class="ty-in"></div><button aria-label="Hide this card">×</button>';
let L=[],i=0,off=false,tm;
el.querySelector('button').onclick=()=>{off=true;clearTimeout(tm);el.classList.remove('on')};
function start(){if(off)return;L=fresh();i=0;if(L.length)next();else tm=setTimeout(start,60000)}   // nothing fresh right now: look again in a minute
function next(){if(off)return;
 if(i>=L.length){el.classList.remove('on');tm=setTimeout(start,12000);return}                      // end of the list: rest, then go round again with fresh times
 const o=L[i++],d=document.createElement('div');d.className='ty-in';
 d.innerHTML='<b>Thank you!</b><span>YouTube username <i>'+esc(o.n)+'</i> joined the '+(o.p?esc(o.p)+' ':'')+'membership</span><small>'+ago(o)+'</small>';
 el.replaceChild(d,el.firstChild);el.classList.add('on');tm=setTimeout(next,(L.length===1?4:secs)*1000)}
whenGo(()=>{tm=setTimeout(start,4000)})});

// ---- scrolling: margin-line progress, current section in the nav, red-pen marks
run('scroll',()=>{const m=$('#prog'),f=()=>m.style.setProperty('--p',Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)).toFixed(4));
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()});
run('spy',()=>{if(!('IntersectionObserver' in window))return;const map={};$$('#links a[href^="#"]').forEach(a=>map[a.getAttribute('href').slice(1)]=a);
const io=new IntersectionObserver(es=>es.forEach(e=>{const a=map[e.target.id];a&&a.classList.toggle('cur',e.isIntersecting)}),{rootMargin:'-42% 0px -55% 0px'});
Object.keys(map).forEach(id=>{const s=document.getElementById(id);s&&io.observe(s)})});
run('ink',()=>{const all=$$('[data-draw]');if(!('IntersectionObserver' in window)){all.forEach(e=>e.classList.add('seen'));return}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.5});all.forEach(e=>io.observe(e))});

// =========================================================================
// CHRISTMAS. Everything from here to the end runs only while <html> has the
// class "xmas" ("christmas" in # 5 of the EDIT ZONE). It adds decoration
// and never changes any of the content above.
// =========================================================================
if(XM.on){
const isDark=()=>document.documentElement.dataset.theme==='dark';
const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const TAU=Math.PI*2;
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')'};

// ---- a line under the date: days to Christmas, then to the new year
run('xmas days',()=>{const ds=$('#datestamp');if(!ds)return;
 const box=document.createElement('span');box.className='xm-datebox';ds.parentNode.insertBefore(box,ds);box.appendChild(ds);
 const el=document.createElement('span');el.className='xm-days';el.setAttribute('aria-hidden','true');box.appendChild(el);
 const HOLLY='<svg viewBox="0 0 34 24" aria-hidden="true"><path d="M17 13.5 13 12l-1-3.6-2.6 1.5-2.5-3-1.5 2.6L2 9l1.4 3-2 2.5 3.5.5 1 3 3-1.5 3 2z" fill="#1f8a4c"/><path d="M17 13.5l4-1.5 1-3.6 2.6 1.5 2.5-3 1.5 2.6L32 9l-1.4 3 2 2.5-3.5.5-1 3-3-1.5-3 2z" fill="#167a40"/><path d="M15.5 13.2 6 11.5M18.5 13.2 28 11.5" stroke="rgba(255,255,255,.35)" stroke-width=".8"/><circle cx="14.6" cy="15.4" r="2.7" fill="#e3262f"/><circle cx="19.4" cy="15.6" r="2.7" fill="#d11f2a"/><circle cx="17" cy="18.8" r="2.7" fill="#e83440"/><circle cx="13.8" cy="14.5" r=".8" fill="#fff" opacity=".8"/><circle cx="18.6" cy="14.7" r=".8" fill="#fff" opacity=".8"/></svg>';
 const upd=()=>{const t=ist(),m=t.getUTCMonth(),d=t.getUTCDate(),y=t.getUTCFullYear();let s;
  if(m===11&&d<24)s=(25-d)+' days to Christmas';
  else if(m===11&&d===24)s='Christmas Eve! One more sleep';
  else if(m===11&&d===25)s='Merry Christmas!';
  else if(m===11&&d===31)s='New Year’s Eve!';
  else if(m===11)s=(32-d)+' days to '+(y+1);
  else if(m===0&&d<=6)s='Happy New Year '+y+'!';
  else s=Math.round((Date.UTC(y,11,25)-Date.UTC(y,m,d))/864e5)+' days to Christmas';
  if(el.dataset.s!==s){el.dataset.s=s;el.innerHTML=HOLLY+'<span>'+s+'</span>'}};
 upd();setInterval(upd,60000)});

// ---- northern lights: painted once, then laid into the sky's own drifting background (no extra layer to move)
run('xmas aurora',()=>{const c=document.createElement('canvas');c.width=520;c.height=210;const g=c.getContext('2d');g.globalCompositeOperation='lighter';
 [[124,20,96,'90,255,170','60,190,255',3,.36],[108,17,80,'70,230,255','140,110,255',7,.22],[96,14,70,'255,110,190','150,100,255',11,.12]].forEach(([y0,amp,len,c1,c2,seed,alpha])=>{const R=rng(seed);
  for(let x=0;x<520;x++){const t=x/520,base=y0+Math.sin(t*TAU*1.2+seed)*amp+Math.sin(t*TAU*3.3+seed*2)*amp*.35,h=len*(.5+.5*R())*(.7+.3*Math.sin(t*TAU*2+seed)),a=alpha*Math.pow(Math.sin(t*Math.PI),.7)*(.45+.55*R());
   const gr=g.createLinearGradient(0,base-h,0,base+3);gr.addColorStop(0,'rgba('+c2+',0)');gr.addColorStop(.55,'rgba('+c2+','+(a*.45).toFixed(3)+')');gr.addColorStop(.9,'rgba('+c1+','+a.toFixed(3)+')');gr.addColorStop(1,'rgba('+c1+',0)');
   g.fillStyle=gr;g.fillRect(x,base-h,1,h+3)}});
 const use=u=>document.documentElement.style.setProperty('--xaur','url("'+u+'")');
 if(c.toBlob)c.toBlob(b=>{if(b)use(URL.createObjectURL(b))});else use(c.toDataURL())});

// ---- the sky: snow falling behind the page, the moon, and Santa now and then
run('xmas sky',()=>{
 const R=Math.random,dust=[];let fl=[],FW=0,FH=0,lt=0,lsy=scrollY,px=-1e4,py=-1e4,moon=null,mkey='',sl=null,nextSl=performance.now()+5500;
 addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY},{passive:true});
 addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')px=py=-1e4},{passive:true});
 addEventListener('mouseout',e=>{if(!e.relatedTarget)px=py=-1e4});
 // a handful of big six-armed flakes that turn as they fall
 const crys=col=>{const c=document.createElement('canvas');c.width=c.height=72;const q=c.getContext('2d');q.translate(36,36);q.strokeStyle=col;q.lineCap='round';q.lineWidth=2.6;
  for(let k=0;k<6;k++){q.rotate(Math.PI/3);q.beginPath();q.moveTo(0,0);q.lineTo(0,-31);q.moveTo(0,-13);q.lineTo(-7,-20);q.moveTo(0,-13);q.lineTo(7,-20);q.moveTo(0,-22);q.lineTo(-5,-27);q.moveTo(0,-22);q.lineTo(5,-27);q.stroke()}return c};
 const CRY={d:crys('#ffffff'),l:crys('#7f9bd0')};let big=[];
 function make(W,H){const n=Math.round(Math.max(70,Math.min(120,W*H/9600)));fl=[];big=[];
  for(let i=0;i<n;i++){const z=R();fl.push({x:R()*W,y:R()*H,z,r:.55+z*z*2.3,v:16+z*44+R()*12,a:.3+z*.66,p:R()*TAU,f:.5+R()*1.3,w:5+R()*13,ox:0,oy:0})}
  for(let i=0,m=W<700?4:8;i<m;i++)big.push({x:R()*W,y:R()*H,r:7+R()*7,v:20+R()*16,rot:R()*TAU,vr:(R()-.5)*.8,p:R()*TAU,a:.38+R()*.3});FW=W;FH=H}
 function mkMoon(r,d,dark){const S=Math.ceil(r*5.6),c=document.createElement('canvas');c.width=c.height=Math.ceil(S*d);const g=c.getContext('2d');g.scale(d,d);const o=S/2;
  let gr=g.createRadialGradient(o,o,r*.8,o,o,S/2);
  if(dark){gr.addColorStop(0,'rgba(255,246,220,.3)');gr.addColorStop(.3,'rgba(255,240,200,.1)');gr.addColorStop(1,'rgba(255,240,200,0)')}
  else{gr.addColorStop(0,'rgba(255,252,240,.95)');gr.addColorStop(.35,'rgba(255,244,214,.36)');gr.addColorStop(1,'rgba(255,244,214,0)')}
  g.fillStyle=gr;g.fillRect(0,0,S,S);
  if(dark){gr=g.createRadialGradient(o-r*.32,o-r*.34,r*.08,o,o,r);gr.addColorStop(0,'#fffdf3');gr.addColorStop(.65,'#f2ead0');gr.addColorStop(1,'#dbcda8');
   g.fillStyle=gr;g.beginPath();g.arc(o,o,r,0,TAU);g.fill();g.save();g.beginPath();g.arc(o,o,r,0,TAU);g.clip();
   [[-.32,-.18,.3,.09],[.22,.2,.24,.08],[-.06,.42,.17,.07],[.4,-.3,.13,.07],[-.45,.28,.11,.06],[.08,-.48,.09,.06]].forEach(m=>{g.fillStyle='rgba(150,130,95,'+m[3]+')';g.beginPath();g.arc(o+m[0]*r,o+m[1]*r,m[2]*r,0,TAU);g.fill()});
   gr=g.createRadialGradient(o-r*.4,o-r*.4,r*.5,o-r*.1,o-r*.1,r*1.4);gr.addColorStop(0,'rgba(60,50,30,0)');gr.addColorStop(1,'rgba(60,50,30,.3)');g.fillStyle=gr;g.fillRect(o-r,o-r,2*r,2*r);g.restore()}
  else{gr=g.createRadialGradient(o,o,0,o,o,r);gr.addColorStop(0,'rgba(255,255,252,1)');gr.addColorStop(.75,'rgba(255,250,232,.95)');gr.addColorStop(1,'rgba(255,246,220,0)');g.fillStyle=gr;g.beginPath();g.arc(o,o,r,0,TAU);g.fill()}
  return {c,S}}
 // Santa's sleigh and four reindeer, Rudolph in front. Drawn facing right with the sleigh at 0,0.
 const DEER=[[48,-3],[78,-6],[108,-9],[138,-12]];
 function team(g,t){const ln=(a,b,c,d)=>{g.moveTo(a,b);g.lineTo(c,d)};
  g.lineWidth=1;g.beginPath();g.moveTo(26,-4);DEER.forEach(([dx,dy],i)=>g.lineTo(dx-8,dy+Math.sin(t*.012+i*1.1)*1.3));g.stroke();
  g.lineWidth=.7;g.beginPath();DEER.forEach(([dx,dy],i)=>{g.moveTo(11,-15.5);g.quadraticCurveTo((11+dx)/2,dy-3,dx+9,dy-8+Math.sin(t*.012+i*1.1)*1.3)});g.stroke();
  DEER.forEach(([dx,dy],i)=>{const s=Math.sin(t*.012+i*1.1);g.save();g.translate(dx,dy+s*1.3);
   g.beginPath();g.ellipse(0,0,10.5,4.4,-.06,0,TAU);g.fill();
   g.beginPath();g.moveTo(6,-2.5);g.lineTo(12,-10.5);g.lineTo(15.5,-9.5);g.lineTo(10,1.2);g.closePath();g.fill();
   g.beginPath();g.ellipse(16.5,-11,4.3,2.3,-.28,0,TAU);g.fill();
   g.beginPath();g.moveTo(12.6,-12.6);g.lineTo(10.6,-15.8);g.lineTo(14.2,-13.2);g.closePath();g.fill();
   g.lineWidth=1.25;g.beginPath();ln(13.6,-12.8,11.6,-19.5);ln(11.6,-19.5,8.6,-22.4);ln(11.6,-19.5,14.8,-23.6);ln(12.6,-16.4,9.6,-17.4);g.stroke();
   g.beginPath();g.moveTo(-9.5,-2);g.lineTo(-13.5,-4.4);g.lineTo(-10.6,.4);g.closePath();g.fill();
   const leg=(x0,a,k)=>{const kx=x0+Math.sin(a)*5.6,ky=2.8+Math.cos(a)*5.6,a2=a+k;g.moveTo(x0,2.4);g.lineTo(kx,ky);g.lineTo(kx+Math.sin(a2)*5.2,ky+Math.cos(a2)*5.2)};
   g.lineWidth=1.7;g.beginPath();leg(6.5,1.15+s*.45,-.9);leg(4.6,.75+s*.45,-.8);leg(-6.5,-1.05-s*.4,.7);leg(-8.4,-.7-s*.4,.75);g.stroke();g.restore()});
  g.beginPath();g.moveTo(-24,-14);g.quadraticCurveTo(-31,-2,-22,6);g.lineTo(14,6);g.quadraticCurveTo(26,5,27,-6);g.quadraticCurveTo(28,-15,21,-14);g.quadraticCurveTo(16,-12,20,-8);g.lineTo(17,-3);g.lineTo(-12,-3);g.lineTo(-16,-14);g.closePath();g.fill();
  g.lineWidth=2.1;g.beginPath();g.moveTo(-27,12);g.lineTo(22,12);g.quadraticCurveTo(32,12,32,4);g.quadraticCurveTo(32,-1,27.5,1);ln(-14,6,-14,12);ln(10,6,10,12);g.stroke();
  g.beginPath();g.ellipse(-20,-20,8,9,-.25,0,TAU);g.fill();
  g.beginPath();g.moveTo(-24,-28);g.lineTo(-17,-27.5);g.lineTo(-21,-32);g.closePath();g.fill();
  g.beginPath();g.ellipse(-3,-10,8,9.5,0,0,TAU);g.fill();
  g.beginPath();g.arc(-1,-21.5,4.8,0,TAU);g.fill();
  g.beginPath();g.moveTo(-5.5,-24.5);g.quadraticCurveTo(-1,-34,7,-30.5);g.lineTo(3,-23.5);g.closePath();g.fill();
  g.beginPath();g.arc(7.6,-30.4,1.9,0,TAU);g.fill();
  g.lineWidth=2.2;g.beginPath();ln(2,-13,11,-15.5);g.stroke()}
 // a flight goes from one side of the sky to the other, and most of the time right across the moon
 function launch(t,W,H,mX,mY,mr){const dir=R()<.5?1:-1,sc=Math.max(.55,Math.min(1.05,W/1280)),m=200*sc,x0=dir>0?-m:W+m,x1=dir>0?W+m:-m;
  let y0=H*(.18+R()*.12),y1=H*(.16+R()*.14);const arc=H*(.02+R()*.04),yAt=u=>y0+(y1-y0)*u-arc*Math.sin(Math.PI*u);
  // most flights cross the lower half of the moon
  if(R()<.8){const um=(mX-x0)/(x1-x0),dy=mY+mr*(.3+R()*.25)-yAt(um);y0+=dy;y1+=dy}
  // and never fly so high that the nav and its lights hide them
  let lo=1e9;for(let i=0;i<=20;i++)lo=Math.min(lo,yAt(i/20));const floor=100+40*sc;if(lo<floor){y0+=floor-lo;y1+=floor-lo}
  return {t0:t,dur:Math.abs(x1-x0)/Math.max(120,Math.min(200,W*.13))*1000,x0,x1,y0,y1,arc,dir,sc}}
 const at=(u)=>sl.y0+(sl.y1-sl.y0)*u-sl.arc*Math.sin(Math.PI*u);
 function drawSl(g,t,dark){const u=(t-sl.t0)/sl.dur;if(u>=1){sl=null;nextSl=t+30000+R()*22000;return}
  const x=sl.x0+(sl.x1-sl.x0)*u,y=at(u)+Math.sin(t*.0026)*3,u2=Math.min(1,u+.01),x2=sl.x0+(sl.x1-sl.x0)*u2,ang=Math.max(-.28,Math.min(.28,Math.atan((at(u2)-at(u))/((x2-x)||1)))),dd=Math.min(devicePixelRatio||1,2);
  for(let k=0;k<2;k++)dust.push({x:x-28*sl.sc*sl.dir+(R()-.5)*6,y:y+12*sl.sc+(R()-.5)*4,vx:-sl.dir*(10+R()*24),vy:6+R()*22,l:0,m:1.1+R()*1.1,s:.5+R()*1.6});
  g.save();g.translate(x,y);g.rotate(ang);g.scale(sl.sc*sl.dir,sl.sc);
  const col=dark?'#0a1430':'#24324f';g.fillStyle=col;g.strokeStyle=col;g.lineCap='round';g.lineJoin='round';g.globalAlpha=1;
  if(dark){g.shadowColor='rgba(255,212,120,.85)';g.shadowBlur=7*dd}
  team(g,t);
  g.shadowColor='rgba(255,50,50,1)';g.shadowBlur=(dark?14:6)*dd;g.fillStyle='#ff3b3b';g.globalAlpha=.75+.25*Math.sin(t*.01);
  g.beginPath();g.arc(158.4,-23.4+Math.sin(t*.012+3.3)*1.3,2.1,0,TAU);g.fill();
  g.restore();g.globalAlpha=1;g.shadowBlur=0;g.shadowColor='transparent'}
 function drawDust(g,dt,dark){if(!dust.length)return;g.globalCompositeOperation=dark?'lighter':'source-over';
  for(let i=dust.length-1;i>=0;i--){const p=dust[i];p.l+=dt;if(p.l>=p.m){dust.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.98;
   const k=1-p.l/p.m,s=p.s*(.6+k*.6);g.globalAlpha=k*(dark?.9:.85);g.fillStyle=dark?(k>.6?'#fff6d0':'#ffc94a'):(k>.6?'#f2b400':'#d99400');
   g.fillRect(p.x-s/2,p.y-s/2,s,s);if(p.s>1.5&&k>.5){g.fillRect(p.x-s*2,p.y-.35,s*4,.7);g.fillRect(p.x-.35,p.y-s*2,.7,s*4)}}
  g.globalCompositeOperation='source-over';g.globalAlpha=1}
 XM.sky=(g,t,W,H,dark,mx,my)=>{
  if(W!==FW||Math.abs(H-FH)>140||!fl.length)make(W,H);
  const dt=lt&&t?Math.min(.05,(t-lt)/1000):0;lt=t;const sy=scrollY,ds=sy-lsy;lsy=sy;
  // the moon by night, a low winter sun by day
  const mr=Math.max(22,Math.min(52,Math.min(W,H)*.05)),dpr=Math.min(devicePixelRatio||1,2),key=mr+'|'+dark+'|'+dpr;
  if(key!==mkey){moon=mkMoon(mr,dpr,dark);mkey=key}
  const mX=W*(W<700?.8:.6)+mx*16,mY=Math.max(W<700?132:128,H*(W<700?.17:.15))+my*16;
  g.globalAlpha=1;if(innerWidth>660 && scrollY>innerHeight*.65)g.drawImage(moon.c,mX-moon.S/2,mY-moon.S/2,moon.S,moon.S);
  if(!RM&&t){if(!sl&&t>nextSl)sl=launch(t,W,H,mX,mY,mr);if(sl)drawSl(g,t,dark)}
  drawDust(g,dt,dark);
  // snow: a gentle wind, a little drift with the scroll, and flakes that dodge the pointer
  const wind=13*Math.sin(t/9000)+8*Math.sin(t/3100+1.3)+4*Math.sin(t/1700+.4),B=[new Path2D,new Path2D,new Path2D,new Path2D];
  for(const f of fl){
   if(dt){f.y+=f.v*dt-ds*(.12+f.z*.5);f.x+=(wind*(.35+f.z)+Math.sin(t*.001*f.f+f.p)*f.w)*dt;
    if(px>-1e3){const dx=f.x-px,dy=f.y-py,q=dx*dx+dy*dy;if(q<8100&&q>1){const r=Math.sqrt(q),k=(1-r/90)*900*dt/r;f.ox+=dx*k;f.oy+=dy*k}}
    f.x+=f.ox*dt;f.y+=f.oy*dt;const damp=Math.pow(.04,dt);f.ox*=damp;f.oy*=damp;
    if(f.y>H+8){f.y=-8;f.x=R()*W}else if(f.y<-12){f.y=H+6;f.x=R()*W}
    if(f.x>W+10)f.x-=W+20;else if(f.x<-10)f.x+=W+20}
   const b=Math.min(3,f.a*4|0),X=f.x+mx*f.z*36,Y=f.y+my*f.z*36;B[b].moveTo(X+f.r,Y);B[b].arc(X,Y,f.r,0,TAU)}
  g.fillStyle='#fff';for(let k=0;k<4;k++){g.globalAlpha=(k+1)/4*(dark?.92:1);g.fill(B[k])}
  if(!dark){g.strokeStyle='rgba(78,108,160,.5)';g.lineWidth=.85;for(let k=0;k<4;k++){g.globalAlpha=.3+(k+1)/4*.6;g.stroke(B[k])}}
  const CS=dark?CRY.d:CRY.l;
  for(const f of big){
   if(dt){f.y+=f.v*dt-ds*.5;f.x+=(wind*1.1+Math.sin(t*.0006+f.p)*14)*dt;f.rot+=f.vr*dt;
    if(f.y>H+20){f.y=-20;f.x=R()*W}else if(f.y<-24){f.y=H+16;f.x=R()*W}
    if(f.x>W+20)f.x-=W+40;else if(f.x<-20)f.x+=W+40}
   g.globalAlpha=f.a;g.save();g.translate(f.x+mx*40,f.y+my*40);g.rotate(f.rot);g.drawImage(CS,-f.r,-f.r,2*f.r,2*f.r);g.restore()}
  g.globalAlpha=1};
 if(RM&&XM.skyDraw)XM.skyDraw(0)});

// ---- in front of the page: sparkles after the mouse and a burst on every tap.
//      The layer is shown only while sparkles are in the air.
run('xmas front',()=>{const cv=$('#xmFront');if(!cv||RM)return;const g=cv.getContext('2d'),R=Math.random,pt=[];let W=0,H=0,d=1,last=0,lastE=0,running=false;
 const sp=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n/2);return c};
 const soft=col=>sp(64,(q,o)=>{const gr=q.createRadialGradient(o,o,0,o,o,o);gr.addColorStop(0,col(1));gr.addColorStop(.42,col(.5));gr.addColorStop(1,col(0));q.fillStyle=gr;q.fillRect(0,0,64,64)});
 const crys=col=>sp(72,(q,o)=>{q.translate(o,o);q.strokeStyle=col;q.lineCap='round';q.lineWidth=2.6;for(let k=0;k<6;k++){q.rotate(Math.PI/3);q.beginPath();q.moveTo(0,0);q.lineTo(0,-31);q.moveTo(0,-13);q.lineTo(-7,-20);q.moveTo(0,-13);q.lineTo(7,-20);q.moveTo(0,-22);q.lineTo(-5,-27);q.moveTo(0,-22);q.lineTo(5,-27);q.stroke()}});
 const star=(c1,glow)=>sp(48,(q,o)=>{q.translate(o,o);const gr=q.createRadialGradient(0,0,0,0,0,o);gr.addColorStop(0,glow);gr.addColorStop(1,'rgba(255,210,90,0)');q.fillStyle=gr;q.fillRect(-o,-o,2*o,2*o);q.fillStyle=c1;q.beginPath();for(let k=0;k<8;k++){const r=k%2?2.6:15,a=k*Math.PI/4;q.lineTo(Math.sin(a)*r,-Math.cos(a)*r)}q.closePath();q.fill()});
 const SET={dark:{soft:soft(a=>'rgba(255,255,255,'+a+')'),crys:crys('#ffffff'),star:star('#fff6d6','rgba(255,226,140,.75)'),dot:soft(a=>'rgba(255,214,110,'+a+')'),red:soft(a=>'rgba(255,90,90,'+a+')')},
  light:{soft:soft(a=>'rgba(150,175,220,'+(a*.75)+')'),crys:crys('#7f9bd0'),star:star('#e9a800','rgba(255,214,100,.55)'),dot:soft(a=>'rgba(228,160,12,'+a+')'),red:soft(a=>'rgba(211,35,43,'+a+')')}};
 const size=()=>{d=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*d);cv.height=Math.round(H*d)};
 const kick=()=>{if(running)return;running=true;last=0;cv.style.visibility='visible';requestAnimationFrame(frame)};
 const add=(x,y,vx,vy,m,s,k,gr)=>{if(pt.length>280)pt.shift();pt.push({x,y,vx,vy,l:0,m,s,k,gr,rot:R()*TAU,vr:(R()-.5)*7});kick()};
 XM.burst=(x,y,n,kind)=>{for(let i=0;i<n;i++){const a=R()*TAU,v=70+R()*230,k=kind==='gold'?(i%3?'star':'dot'):(i%4===0?'red':i%2?'crys':'star');add(x,y,Math.cos(a)*v,Math.sin(a)*v-60,.75+R()*.6,(k==='crys'?6:k==='star'?7:5)+R()*7,k,260)}};
 addEventListener('pointerdown',e=>{if(e.button>0||!e.target.closest||e.target.closest('#life,.globe-btn,#gmStage,input,textarea,select,.xm-treebtn,.xm-orn'))return;XM.burst(e.clientX,e.clientY,e.pointerType==='mouse'?12:9,'snow')},{passive:true});
 if(FINE)addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const n=performance.now();if(n-lastE<34)return;lastE=n;add(e.clientX+(R()-.5)*6,e.clientY+(R()-.5)*6,(R()-.5)*24,16+R()*26,.5+R()*.35,4+R()*5,R()<.55?'star':'dot',40)},{passive:true});
 function frame(t){const dt=last?Math.min(.05,(t-last)/1000):.016;last=t;
  if(cv.clientWidth!==W||cv.clientHeight!==H)size();
  g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);const dark=isDark(),S=dark?SET.dark:SET.light;
  g.globalCompositeOperation=dark?'lighter':'source-over';
  for(let i=pt.length-1;i>=0;i--){const p=pt[i];p.l+=dt;if(p.l>=p.m){pt.splice(i,1);continue}p.vy+=p.gr*dt;p.vx*=Math.pow(.3,dt);p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;
   const k=1-p.l/p.m,s=p.s*(.45+.55*k);g.globalAlpha=Math.min(1,k*1.6);g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.drawImage(S[p.k],-s,-s,2*s,2*s);g.restore()}
  g.globalCompositeOperation='source-over';g.globalAlpha=1;
  if(pt.length&&!document.hidden)requestAnimationFrame(frame);else{pt.length=0;g.clearRect(0,0,W,H);cv.style.visibility='hidden';running=false}}
 size()});

// ---- a string of lights hanging under the nav, changing its pattern every few seconds
// (the string is its own fixed layer right under the nav, not inside it: the nav blurs the sky behind it,
//  and keeping the twinkling out of that blur keeps scrolling smooth)
run('xmas lights',()=>{const nav=$('.nav');if(!nav)return;const box=document.createElement('div');box.className='xm-lights';box.setAttribute('aria-hidden','true');$('#home').appendChild(box);
 const COL=['r','y','g','b'],MODES=['tw','ch','tw','al','br'];let w0=0,mi=0,ft=0;
 const place=()=>{const r=nav.getBoundingClientRect();box.style.left=(r.left+14)+'px';box.style.width=Math.max(0,r.width-28)+'px';box.style.top=(r.height-4)+'px'};
 function build(){place();const w=Math.round(box.clientWidth);if(!w||w===w0)return;w0=w;const n=Math.max(2,Math.round(w/310)),seg=w/n,cy=42;let wire='',bulbs='',glows='',k=0;
  for(let i=0;i<n;i++){const x0=i*seg,x1=x0+seg,cx=(x0+x1)/2;wire+='M'+x0.toFixed(1)+' 3Q'+cx.toFixed(1)+' '+cy+' '+x1.toFixed(1)+' 3';
   for(let j=1,m=Math.max(3,Math.round(seg/42));j<m;j++){const u=j/m,iu=1-u,X=iu*iu*x0+2*iu*u*cx+u*u*x1,Y=iu*iu*3+2*iu*u*cy+u*u*3,a=Math.atan2(2*iu*(cy-3)+2*u*(3-cy),2*iu*(cx-x0)+2*u*(x1-cx))*57.2958+((k*37)%13-6);
    const r=a/57.2958;
    bulbs+='<g class="b c'+COL[k%4]+'" transform="translate('+X.toFixed(1)+' '+Y.toFixed(1)+') rotate('+a.toFixed(1)+')"><rect class="s" x="-2.4" y="-.6" width="4.8" height="4.8" rx="1.1"/><path class="l" d="M0 3.8c-3.4 0-4.4 3.4-3.9 6.3.5 3 2.4 5.3 3.9 6.5 1.5-1.2 3.4-3.5 3.9-6.5.5-2.9-.5-6.3-3.9-6.3z"/><ellipse class="h" cx="-1.4" cy="8.4" rx=".95" ry="2.2"/></g>';
    glows+='<i class="c'+COL[k%4]+(k%2?' e':' o')+'" style="left:'+(X-Math.sin(r)*10).toFixed(1)+'px;top:'+(Y+Math.cos(r)*10).toFixed(1)+'px;--t:'+(1.3+((k*7)%9)*.17).toFixed(2)+'s;--d:'+(-((k*13)%17)*.23).toFixed(2)+'s;--c:'+(-k*.11).toFixed(2)+'s"></i>';k++}}
  box.innerHTML='<svg viewBox="0 0 '+w+' 39" preserveAspectRatio="none"><path class="w" d="'+wire+'"/>'+bulbs+'</svg>'+glows}
 box.dataset.m='tw';build();
 if('ResizeObserver' in window)new ResizeObserver(()=>build()).observe(nav);addEventListener('resize',build);
 if(!RM)setInterval(()=>{if(document.hidden||box.dataset.m==='fl')return;mi=(mi+1)%MODES.length;box.dataset.m=MODES[mi]},7000);
 XM.flash=()=>{if(RM)return;box.dataset.m='fl';clearTimeout(ft);ft=setTimeout(()=>{box.dataset.m=MODES[mi]},2400)}});

// ---- snow settled on top of the cards and buttons (drawn to fit each one, redrawn when it resizes)
run('xmas snow caps',()=>{
 const LIST=[['.card.query',.65],['.card.game',.6],['.ses',.76],['.plan',.59],['#ty',.7]];
 const items=[];let n=0;
 LIST.forEach(([sel,fr])=>$$(sel).forEach(el=>{if(el._xs)return;const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','xm-snow');s.setAttribute('aria-hidden','true');el.appendChild(s);el._xs={el,s,fr,seed:++n*7919+13,w:-1};items.push(el._xs)}));
 function build(it){const w=it.el.offsetWidth;if(!w||w===it.w)return;it.w=w;const R=rng(it.seed),cw=Math.round(w*it.fr+8),E=11;
  let d='M2 '+(E+2.5)+'C-.5 '+(E+.5)+' .5 '+(E-3.5)+' 4.5 '+(E-4.5),x=4.5;
  while(x<cw-14){const nx=Math.min(cw-5,x+12+R()*30),ty=E-7-R()*7;d+='Q'+((x+nx)/2).toFixed(1)+' '+ty.toFixed(1)+' '+nx.toFixed(1)+' '+(E-4-R()*2.5).toFixed(1);x=nx}
  d+='C'+(cw+.5)+' '+(E-3.5)+' '+(cw+.5)+' '+(E+.5)+' '+(cw-2)+' '+(E+2.5);
  let bx=cw-6;while(bx>10){bx-=16+R()*44;if(bx<10)break;if(R()<.6){const r=1.6+R()*1.9,l=2.5+R()*5.5;d+='L'+(bx+r).toFixed(1)+' '+(E+2.5)+'C'+(bx+r).toFixed(1)+' '+(E+2.5+l).toFixed(1)+' '+(bx-r).toFixed(1)+' '+(E+2.5+l).toFixed(1)+' '+(bx-r).toFixed(1)+' '+(E+2.5)}}
  d+='L2 '+(E+2.5)+'Z';
  it.s.setAttribute('viewBox','0 0 '+cw+' 22');it.s.style.width=cw+'px';it.s.style.left=((w-cw)/2)+'px';
  it.s.innerHTML='<path d="'+d+'" fill="url(#xm-snowg)"/>'}
 items.forEach(build);
 if('ResizeObserver' in window){const ro=new ResizeObserver(es=>es.forEach(e=>e.target._xs&&build(e.target._xs)));items.forEach(it=>ro.observe(it.el))}
 else addEventListener('resize',()=>items.forEach(build))});

// ---- ornaments hanging at the top of a few sections. They swing, wobble when touched and sparkle when tapped.
run('xmas ornaments',()=>{
 const CAP='<path d="M19.4 7.6a2.6 2.6 0 0 1 5.2 0" fill="none" stroke="url(#xm-metal)" stroke-width="1.5"/><rect x="17" y="7" width="10" height="7" rx="1.8" fill="url(#xm-metal)"/><path d="M17 9.4h10" stroke="rgba(90,60,0,.35)" stroke-width=".8"/>';
 const SVG={
  ball:(c,sym)=>'<svg class="ob" viewBox="0 0 44 60">'+CAP+'<circle cx="22" cy="36" r="19.5" fill="url(#xm-b'+c+')"/><path d="M3.3 30.5c6.2 3.4 12.4 3.4 18.7 0s12.5-3.4 18.7 0" fill="none" stroke="rgba(255,232,160,.7)" stroke-width="1.4"/>'
   +(sym?'<text x="22" y="49" text-anchor="middle" font-size="13.5" font-family="Georgia,\'Times New Roman\',serif" font-style="italic" fill="rgba(255,238,185,.95)">'+sym+'</text>':'<path d="M7 42c5 2.6 10 2.6 15 0s10-2.6 15 0" fill="none" stroke="rgba(255,232,160,.45)" stroke-width="1"/>')
   +'<ellipse cx="14.5" cy="26.5" rx="5.6" ry="3.2" fill="#fff" opacity=".45" transform="rotate(-38 14.5 26.5)"/><circle cx="11.6" cy="32.4" r="1.3" fill="#fff" opacity=".7"/></svg>',
  drop:c=>'<svg class="ob ob-d" viewBox="0 0 44 80">'+CAP+'<path d="M22 14C33 15 35.5 28.5 29.5 38.5 26.2 44 23.8 54 22 74 20.2 54 17.8 44 14.5 38.5 8.5 28.5 11 15 22 14Z" fill="url(#xm-b'+c+')"/><path d="M12.4 24.5h19.2M11.2 31h21.6M15.2 38h13.6" stroke="rgba(255,232,160,.55)" stroke-width="1.1"/><ellipse cx="17" cy="24" rx="2.4" ry="5" fill="#fff" opacity=".4" transform="rotate(14 17 24)"/></svg>',
  star:c=>'<svg class="ob" viewBox="0 0 44 54">'+CAP+'<g transform="translate(0 3)"><path d="M22 12L26.47 23.85L39.12 24.44L29.23 32.35L32.58 44.56L22 37.6L11.42 44.56L14.77 32.35L4.88 24.44L17.53 23.85Z" fill="url(#xm-b'+c+')" stroke="rgba(110,70,0,.35)" stroke-width=".8" stroke-linejoin="round"/><path d="M22 12V37.6M4.88 24.44L29.23 32.35M39.12 24.44L14.77 32.35" stroke="rgba(255,255,255,.28)" stroke-width=".8"/></g></svg>'};
 const SETS=[['stack',[['drop','B','',34],['ball','R','∑',70]]],['membership',[['ball','Y','√',48],['ball','G','',90],['star','R','',30]]],['upcoming',[['ball','B','∫',64],['drop','Y','',40]]]];
 SETS.forEach(([id,list],si)=>{const sec=document.getElementById(id),w=sec&&sec.querySelector('.wrap');if(!w)return;
  const box=document.createElement('div');box.className='xm-orn';box.setAttribute('aria-hidden','true');
  box.innerHTML=list.map((o,i)=>'<span class="o" style="--l:'+o[3]+';--sw:'+(3.1+((si*3+i)%5)*.42).toFixed(2)+'s;--dl:-'+(((si*7+i*3)%9)*.37).toFixed(2)+'s"><i class="str"></i>'+SVG[o[0]](o[1],o[2])+'</span>').join('');
  w.insertBefore(box,w.firstChild);
  box.querySelectorAll('.o').forEach(o=>{const ob=o.querySelector('svg'),jig=()=>{o.classList.remove('jig');void o.offsetWidth;o.classList.add('jig')};
   ob.addEventListener('pointerenter',jig);
   ob.addEventListener('click',()=>{jig();const r=ob.getBoundingClientRect();XM.burst&&XM.burst(r.left+r.width/2,r.top+r.height*.6,20,'gold')});
   o.addEventListener('animationend',e=>{if(e.animationName==='xo-jig')o.classList.remove('jig')})})})});

// ---- the hero tree: three helices wound round a cone, x = r·cos θ and z = r·sin θ,
//      with r = R·t and θ = 14π·t. It turns slowly, follows the mouse a little, and
//      lights up (with the lights under the nav) when its star is clicked.
run('xmas tree',()=>{
 const hero=$('#tree-lesson'),cv=$('#xmTree'),ow=hero&&hero.querySelector('.orbit-wrap');if(!cv||!ow)return;
 const g=cv.getContext('2d'),wrap=hero.querySelector('.wrap'),h1=hero.querySelector('h1'),top=hero.querySelector('.hero-top'),grid=hero.querySelector('.hero-grid');
 const cap=document.createElement('div');cap.className='xm-treecap';cap.setAttribute('aria-hidden','true');
 cap.innerHTML='<b>r = R·t,&nbsp; θ = 14π·t</b><span>a Christmas tree is a helix on a cone</span>';ow.appendChild(cap);
 const btn=document.createElement('button');btn.type='button';btn.className='xm-treebtn';btn.setAttribute('aria-label','Light up the Christmas tree');btn.title='Light up the tree';btn.hidden=true;wrap.appendChild(btn);
 const RR=rng(2512),PTS=[],ORN=[],TURN=7;
 for(let k=0;k<3;k++)for(let i=0;i<150;i++){const t=Math.pow((i+.5)/150,.66);PTS.push({t,a:t*TURN*TAU+k*TAU/3,c:k,s:RR(),ph:RR()*TAU,j:1})}
 for(let i=0;i<110;i++)PTS.push({t:Math.pow(RR(),.6),a:RR()*TAU,c:3,s:RR(),ph:RR()*TAU,j:.3+RR()*.62});
 for(let i=0;i<16;i++)ORN.push({t:.18+.74*(i+RR()*.7)/16,a:i*2.39996+RR()*.4,c:i%4});
 const PAL={dark:['#ffd24a','#ff4d5a','#7af0b4','#ffffff'],light:['#d99400','#d3232b','#11854a','#7d92bf']},
       OC={dark:['#ff3b4a','#ffcc33','#3fa9ff','#c27bff'],light:['#d3232b','#e0a000','#2b6fd6','#8b3fd6']},SP={};
 const spr=(col,dark)=>{const key=col+dark;if(SP[key])return SP[key];const c=document.createElement('canvas');c.width=c.height=48;const q=c.getContext('2d'),gr=q.createRadialGradient(24,24,0,24,24,24);
  if(dark){gr.addColorStop(0,'#fff');gr.addColorStop(.1,col);gr.addColorStop(.3,rgba(col,.4));gr.addColorStop(1,rgba(col,0))}
  else{gr.addColorStop(0,col);gr.addColorStop(.22,col);gr.addColorStop(.34,rgba(col,.3));gr.addColorStop(1,rgba(col,0))}
  q.fillStyle=gr;q.fillRect(0,0,48,48);return SP[key]=c};
 let box=null,dpr=1,vis=true,rot=0,boost=0,last=0,mT=0,mC=0;
 function layout(){
   const w=ow.clientWidth,h=ow.clientHeight;if(!w)return;
   box={side:true,w,h,x:0,y:0,hd:h};dpr=Math.min(devicePixelRatio||1,2);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
   btn.hidden=false;btn.style.left=(ow.offsetLeft+w*.5-26)+'px';btn.style.top=(ow.offsetTop+h*.075-26)+'px';draw(performance.now())}

 function draw(t){if(!box)return;const dark=isDark(),w=box.w,hd=box.hd,al=box.side?1:.42;
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,box.h);
  const cx=w/2,sY=hd*.075,ay=sY+hd*.05,by=hd*.79,Hc=by-ay,Rb=Math.min(Hc*.4,w*.42),D=Hc*3.4,tl=.24,ct=Math.cos(tl),st=Math.sin(tl),mid=(ay+by)/2,k=Hc/320;
  const P=(tt,a,j)=>{const r=Rb*(.015+.985*tt)*j,X=r*Math.cos(a),Z0=r*Math.sin(a),Y0=ay+tt*Hc-mid,Y=Y0*ct-Z0*st,Z=Y0*st+Z0*ct,f=D/(D+Z);return [cx+X*f,mid+Y*f,f]};
  const gy=mid+(Hc/2)*ct;let gr;
  // snow under the tree, and the trunk
  g.save();g.globalAlpha=al;g.translate(cx,gy);g.scale(1,.3);gr=g.createRadialGradient(0,0,0,0,0,Rb*1.6);
  gr.addColorStop(0,dark?'rgba(236,244,255,.55)':'rgba(255,255,255,1)');gr.addColorStop(.6,dark?'rgba(200,220,255,.15)':'rgba(255,255,255,.6)');gr.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=gr;g.beginPath();g.arc(0,0,Rb*1.6,0,TAU);g.fill();g.restore();
  g.globalAlpha=al;g.fillStyle=dark?'#4a2a12':'#6b3b1c';g.fillRect(cx-Rb*.07,gy-Rb*.22,Rb*.14,Rb*.22);
  // the lights: back half first, then the front half, so the tree has depth
  const pal=PAL[dark?'dark':'light'],oc=OC[dark?'dark':'light'],a0=rot+mC,tw=t*.0032,bo=1+boost*.5;
  const pts=front=>{g.globalCompositeOperation=dark?'lighter':'source-over';
   for(const p of PTS){const a=p.a+a0,sn=Math.sin(a);if((sn<0)!==front)continue;const q=P(p.t,a,p.j),fb=.5-.5*sn,gl=p.c===3,sz=(gl?4:6+p.s*4.2)*k*q[2]*(.72+.38*fb)*bo;
    g.globalAlpha=al*(gl?.5:1)*(.16+.84*fb)*(.55+.45*Math.sin(tw*(.7+p.s)+p.ph));g.drawImage(spr(pal[p.c],dark),q[0]-sz,q[1]-sz,sz*2,sz*2)}};
  const orns=front=>{g.globalCompositeOperation='source-over';
   for(const o of ORN){const a=o.a+a0,sn=Math.sin(a);if((sn<0)!==front)continue;const q=P(o.t,a,1.04),fb=.5-.5*sn,r=Math.max(1.8,5.4*k*q[2]),c=oc[o.c];
    gr=g.createRadialGradient(q[0]-r*.35,q[1]-r*.4,r*.1,q[0],q[1],r);gr.addColorStop(0,'#fff');gr.addColorStop(.3,c);gr.addColorStop(1,rgba(c,.9));
    g.globalAlpha=al*(.28+.72*fb);g.fillStyle=gr;g.beginPath();g.arc(q[0],q[1],r,0,TAU);g.fill()}};
  pts(false);orns(false);pts(true);orns(true);
  // presents under the tree (only when it stands in the open)
  g.globalCompositeOperation='source-over';g.globalAlpha=al;
  if(box.side)[[-.92,.46,.34,'#d3232b','#ffd24a','.sql'],[.02,.38,.44,'#11854a','#ff5060','.py'],[.9,.46,.3,'#e6a40c','#c8102e','.xlsx']].forEach(([dx,gw,gh,c1,c2,lab])=>{
   const bw=Rb*gw,bh=Rb*gh,x0=cx+dx*Rb-bw/2,y0=gy+Rb*.2-bh,lh=bh*.22;
   g.fillStyle=c1;g.fillRect(x0,y0,bw,bh);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(x0+bw*.7,y0,bw*.3,bh);
   g.fillStyle=c2;g.fillRect(x0+bw*.66,y0,bw*.1,bh);
   g.fillStyle=c1;g.fillRect(x0-bw*.05,y0-lh,bw*1.1,lh);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(x0-bw*.05,y0-lh,bw*1.1,lh*.3);
   g.fillStyle=c2;g.fillRect(x0+bw*.66,y0-lh,bw*.1,lh);
   g.beginPath();g.ellipse(x0+bw*.71-bw*.11,y0-lh-bh*.08,bw*.12,bh*.09,-.5,0,TAU);g.ellipse(x0+bw*.71+bw*.11,y0-lh-bh*.08,bw*.12,bh*.09,.5,0,TAU);g.fill();
   if(Rb>56){g.fillStyle='rgba(255,255,255,.92)';g.font='600 '+Math.max(7.5,Rb*.085).toFixed(1)+'px "IBM Plex Mono",ui-monospace,monospace';g.textAlign='center';g.textBaseline='middle';g.fillText(lab,x0+bw*.33,y0+bh*.56)}});
  // the star on top: a glow, slow rays, and a gold star that turns
  const rs=Hc*.072*(1+boost*.4);g.globalCompositeOperation=dark?'lighter':'source-over';
  gr=g.createRadialGradient(cx,sY,0,cx,sY,rs*3.6);gr.addColorStop(0,dark?'rgba(255,226,140,.85)':'rgba(255,206,80,.55)');gr.addColorStop(.35,dark?'rgba(255,200,90,.22)':'rgba(255,206,80,.16)');gr.addColorStop(1,'rgba(255,200,90,0)');
  g.globalAlpha=al;g.fillStyle=gr;g.beginPath();g.arc(cx,sY,rs*3.6,0,TAU);g.fill();
  if(dark){g.save();g.translate(cx,sY);g.rotate(t*.00025);g.strokeStyle='rgba(255,236,170,.55)';g.lineWidth=1;for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.beginPath();g.moveTo(0,rs*1.25);g.lineTo(0,rs*(i%2?2.3:3.4));g.stroke()}g.restore()}
  g.globalCompositeOperation='source-over';const sx=.3+.7*Math.abs(Math.cos(t*.0008));
  g.save();g.translate(cx,sY);g.scale(sx,1);g.beginPath();for(let i=0;i<10;i++){const r=i%2?rs*.44:rs,an=-Math.PI/2+i*Math.PI/5;g.lineTo(Math.cos(an)*r,Math.sin(an)*r)}g.closePath();
  gr=g.createLinearGradient(-rs,-rs,rs,rs);gr.addColorStop(0,'#fff7cf');gr.addColorStop(.5,'#ffd24a');gr.addColorStop(1,'#d48f00');g.fillStyle=gr;g.fill();g.lineWidth=.8/sx;g.strokeStyle='rgba(140,88,0,.55)';g.stroke();g.restore();
  g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 function frame(t){requestAnimationFrame(frame);if(!vis||document.hidden||!box||document.body.classList.contains("hushed")){last=0;return}const dt=last?Math.min(.05,(t-last)/1000):.016;last=t;
  rot+=dt*(.32+boost*7);boost*=Math.exp(-dt/.9);mC+=(mT-mC)*Math.min(1,dt*3);draw(t)}
 btn.addEventListener('click',()=>{boost=1;XM.flash&&XM.flash();const r=btn.getBoundingClientRect();XM.burst&&XM.burst(r.left+r.width/2,r.top+r.height/2,34,'gold');if(RM)draw(0)});
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mT=(e.clientX/innerWidth-.5)*1.1},{passive:true});
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{vis=es[0].isIntersecting},{rootMargin:'80px'}).observe(hero);
 let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(layout,120)});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);
 layout();whenGo(()=>setTimeout(layout,60));
 new MutationObserver(()=>{if(RM)draw(0)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 if(!RM)requestAnimationFrame(frame)});
}

// ---------- 3D snow, orbit trails and tech badges ----------
run('Winter scene',()=>{
 const hero=SITE.hero, heading=$('.hero h1'), stage=$('#stage'), glass=$('#glass'), orb=$('#snowglobe'), trails=$('#orbits3'), field=$('#flakes');
 heading.firstChild.nodeValue=hero.firstLine;
 heading.querySelector('span').firstChild.nodeValue=hero.secondLine;
 $('#mission').textContent=hero.intro;
 $('#occasion').textContent=XM.on?hero.holidayLabel:hero.regularLabel;
 if(!XM.on){$('.eyeline use').setAttribute('href','#shine');glass.title='Spin the data globe';glass.setAttribute('aria-label',glass.title)}
 const pi=Math.PI,TAU=2*pi,rnd=Math.random,clamp=(n,l,h)=>Math.min(h,Math.max(l,n));
 const o=orb.getContext('2d'),r=trails.getContext('2d'),s=field.getContext('2d');
 const snow=Array.from({length:245},()=>({a:rnd()*TAU,d:Math.sqrt(rnd()),v:.045+rnd()*.18,h:rnd(),p:rnd()*TAU}));
 const stars=Array.from({length:180},(_,i)=>({x:rnd(),y:rnd(),z:.15+.85*rnd(),p:rnd()*TAU,b:i%14===0}));
 const rings=Array.from({length:148},(_,i)=>({a:rnd()*TAU,r:rnd(),w:rnd(),p:rnd()*TAU}));
 const earth=Array.from({length:840},(_,i)=>{let y=i/420-1,x=Math.sqrt(1-y*y);return [x,y,i*2.39996]});
 let tx=0,ty=0,px=0,py=0,power=0,angle=0,vis=true,prev=0,raf=0,W,H,S,U,V,glide=0;
 const gems=$$('.gem');
 function fit(c,ctx){const d=Math.min(1.5,devicePixelRatio||1);c.width=Math.round(c.clientWidth*d);c.height=Math.round(c.clientHeight*d);ctx.setTransform(d,0,0,d,0,0)}
 function resize(){fit(orb,o);fit(trails,r);fit(field,s);W=field.clientWidth;H=field.clientHeight;S=orb.clientWidth;U=trails.clientWidth;V=trails.clientHeight;if(RM)paint(0)}
 function dot(c,x,y,r,a,col){c.globalAlpha=a;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
 function glimmer(c,x,y,R,a,col){
   c.save();c.translate(x,y);c.globalAlpha=a;c.fillStyle=col;c.shadowBlur=9;c.shadowColor=col;
   c.beginPath();c.moveTo(0,-R);for(let i=0;i<4;i++){c.quadraticCurveTo(0,0,R,0);c.rotate(pi*.5)}c.fill();c.restore()
 }
 function paint(t){
   const dt=prev?Math.min(.06,(t-prev)*.001):0;prev=t;
   const sec=.001*t;
   px+=(tx-px)*.085;py+=(ty-py)*.085;angle+=dt*(.33+power*3.2);power*=Math.exp(-dt*1.1);glide+=dt*power;
   if(!RM){
     glass.style.transform='translate3d('+px*7+'px,'+py*4+'px,10px) rotateY('+px*7+'deg) rotateX('+(-py*5)+'deg) rotateZ('+(power*power*6*Math.sin(sec*23))+'deg)';
     $('#souvenir').style.setProperty('--rx',(23+13*px)+'%');
     gems.forEach((a,i)=>{const h=i%2===0?-1:1,dy=i<2?-1:1,amp=(i%3+1)*4;
      a.style.transform='translate3d('+(px*amp+h*power*22)+'px,'+(py*amp+dy*power*26)+'px,'+(power*35)+'px) rotateY('+(px*9)+'deg) rotateX('+(-py*10)+'deg)'})
   }
   o.clearRect(0,0,S,S);s.clearRect(0,0,W,H);r.clearRect(0,0,U,V);
   for(const f of stars){
     let x=(f.x*W+22*Math.sin(sec*.4+f.p)*f.z-px*12*f.z+W)%W,
       y=(f.y*H+sec*(XM.on?12+f.z*f.z*34:0)+H-py*9*f.z)%H;
     const a=(.24+f.z*.57)*(.8+.2*Math.cos(f.p+sec*1.6))*(x<W*.44&&y>H*.19&&y<H*.75?.48:1);
     if(f.b)glimmer(s,x,y,3+f.z*6,a,'#d7f7ff');else dot(s,x,y,.4+f.z*f.z*1.65,a,'#e2eeff')
   }
   // Project tilted 3D elliptical paths with a short focal length and a back layer.
   function orbit(a,k,j){
     const z=Math.sin(a),pers=1/(1-.115*z),x=Math.cos(a)*U*k*pers, y=z*V*.238*pers, tilt=-.36+j*.062+py*.08;
     return [U*.5+x*Math.cos(tilt)-y*Math.sin(tilt)+px*6,V*.467+x*Math.sin(tilt)+y*Math.cos(tilt),z]
   }
   for(let j=0;j<2;j++){
     const color=r.createLinearGradient(U*.09,V*.59,U*.91,V*.26);
     for(let [off,al] of [[0,.13],[.09,.91],[.15,.15],[.8,.14],[.92,.87],[1,.1]])color.addColorStop(off,'rgba('+(j?'137,207,255':'255,208,138')+','+al+')');
     r.strokeStyle=color;r.lineWidth=j?.75:1.26;r.globalAlpha=j?.71:.9;r.beginPath();
     for(let k=0;k<=160;k++){let p=orbit(TAU*k/160,.451-j*.02,j);r.lineTo(p[0],p[1])}r.stroke()
   }
   for(let f of rings){
      let [x,y,z]=orbit(f.a+angle*.35,.413+f.r*.056,f.r);
      let a=(.53+.42*Math.sin(f.p+t*.002)),col=f.w>.44?'#ffe2a0':'#b6eaff';
      if(f.w>.95)glimmer(r,x,y,4*U/635+2.5,a,col);else dot(r,x,y,(.67+f.w)*(1+.29*z),a,col)
   }
   if(XM.on){
     const cx=S*.501,cy=S*.402,rad=S*.383;
     o.save();o.beginPath();o.arc(cx,cy,rad,0,TAU);o.clip();
     for(const f of snow){
        // Horizontal slices through a sphere. Front flakes travel faster and appear larger.
        const y=2*((f.h+sec*f.v+glide*.8)%1)-1,w=Math.sqrt(1-y*y)*f.d,a=f.a+angle*.28+power*y*5;
        const x=w*Math.cos(a),z=w*Math.sin(a),focal=3.6/(3.6-z);
        if(z<-.06&&power<.05)continue;
        const X=cx+rad*x*focal,Y=cy+rad*y*focal;
        dot(o,X,Y,(.5+f.v*4)*focal*S/430,clamp(.31+.54*z+.22*power,.15,.98),'white')
     }
     glimmer(o,.503*S,.09*S,S*(.032+power*.1),.64+.29*Math.sin(t*.003),'#fff9c9');o.restore()
   }else{
     const g=o.createRadialGradient(S*.39,S*.3,0,S*.5,S*.5,.4*S);g.addColorStop(0,'#3477b9');g.addColorStop(.8,'#091d52');g.addColorStop(1,'#2c8cb8');dot(o,S*.5,S*.5,S*.398,1,g);
     for(let [d,y,a] of earth){a+=angle;let z=d*Math.sin(a),k=S*.39*3.5/(3.5-z);
       if(z>.04)dot(o,S*.5+d*Math.cos(a)*k,S*.5+y*k,1.2+z*1.2,.35+.64*z,'#8ddfff')}
   }
 }
 function spin(){if(RM){XM.burst&&XM.burst(innerWidth/2,230,12,'gold');angle+=.32;paint(0);return}power=1;XM.flash&&XM.flash();const b=glass.getBoundingClientRect();XM.burst&&XM.burst(b.x+b.width*.5,b.y+b.height*.12,38,'gold')}
 glass.onclick=spin;
 function frame(t){raf=0;if(!vis||document.hidden||RM)return;if(!document.body.matches('.hushed,.docked')&&t-prev>34)paint(t);raf=requestAnimationFrame(frame)}
 function wake(){if(!raf&&!RM&&vis&&!document.hidden){prev=0;raf=requestAnimationFrame(frame)}}
 resize();paint(0);wake();
 if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{vis=e.isIntersecting;wake()}).observe($('#home'));
 document.addEventListener('visibilitychange',wake);
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(stage);
 addEventListener('resize',resize);
 $('#home').addEventListener('pointermove',e=>{if(RM||e.pointerType!=='mouse')return;tx=e.clientX/innerWidth*2-1;ty=(e.clientY+scrollY)/H*2-1},{passive:true});
 $('#home').addEventListener('pointerleave',()=>{tx=ty=0});
});
run('Polish',()=>{
 const update=()=>document.body.classList.toggle('deep',scrollY>$('#home').offsetHeight*.72);
 addEventListener('scroll',update,{passive:true});update();
 const hide=()=>{$('#links').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')};
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
 document.addEventListener('click',e=>{if(!e.target.closest('.navin'))hide()});
 if(!RM&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  for(const card of $$('.plan,.fcard,.cs,.co,.sk .t:not(.core),.ses')){
   card.addEventListener('pointermove',e=>{const b=card.getBoundingClientRect(); card.style.setProperty('--tilty',((e.clientX-b.x)/b.width-.5)*7+'deg');card.style.setProperty('--tiltx',(.5-(e.clientY-b.y)/b.height)*7+'deg')},{passive:true});
   card.onpointerleave=()=>{card.style.removeProperty('--tilty');card.style.removeProperty('--tiltx')};
  }
 }
});

if('IntersectionObserver' in window){
  const sleeper=new IntersectionObserver(rows=>rows.forEach(q=>q.target.classList.toggle('sleep',!q.isIntersecting)),{rootMargin:'70px'});
  $$('main>section,.ribbons,footer').forEach(el=>sleeper.observe(el))
}


// ---------- The member video lists and the firework ----------
run('Member videos',()=>{
  const dialog=$('#library'),list=$('#petals'),month=$('#release'),scrollbox=$('.libscroll'),close=$('#libX');
  const shapes=['0deg','90deg','180deg','270deg'];
  $$('.parcel').forEach(p=>{
    p.innerHTML='<div class="pack">'+shapes.map(a=>'<i class="face" style="--angle:'+a+'"></i>').join('')+'<i class="face lid"></i><i class="tie"></i><i class="tie"></i></div>';
    const fit=()=>{p.style.setProperty('--half',p.offsetWidth*.33+'px');p.style.setProperty('--bow',p.offsetWidth*.064+'px')};
    fit();if('ResizeObserver'in window)new ResizeObserver(fit).observe(p);
  });
  const tiers=[SITE.price,SITE.price2],tabs=$$('#choices button');
  const label=['Freshers','AI + Case Study'];
  const pagesize=16,seen=new Set(),base=[],extra=[],months=[];
  function collect(arr,group,target){
    for(const line of arr||[]){
      const [u,...caption]=String(line).split('|'),url=u.trim();let id=ytId(url);
      if(!id&&/^[\w-]{11}$/.test(url))id=url;
      if(!id||seen.has(id))continue;
      seen.add(id);
      target.push({id,url:'https://youtu.be/'+id,group,title:caption.join('|').trim()||FULLNAMES[id]||''});
    }
  }
  collect(SITE.fresherVideos,'Freshers',base);
  for(const m of [...MON].reverse()){
    const before=extra.length;collect(SITE.premium2027[m],m+' 2027',extra);
    if(extra.length>before)months.push(m+' 2027');
  }
  const library=[base,[...extra,...base]];
  const count=n=>n+' video'+(n===1?'':'s');
  let tier=0,page=0,origin=null,armed=true,trigger=null,timer=0,frameId=0,freedom=0,lastScroll=0;
  const fetching=new Map();
  function lookup(v,card){
    if(v.title||!navigator.onLine)return;
    // For future bare links, request only public oEmbed metadata. No API key.
    if(!fetching.has(v.id))fetching.set(v.id,fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent(v.url),{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.ok?r.json():{}).then(r=>r.title||'').catch(()=>''));
    fetching.get(v.id).then(t=>{
      if(!t)return;v.title=t;card.title=t;card.querySelector('.caption').textContent=t;
    })
  }
  function tile(v,i){
    const a=document.createElement('a');a.className='petal';a.target='_blank';a.rel='noopener noreferrer';a.href=v.url;
    const title=v.title||v.group+' · Video '+(i+page*pagesize+1);
    a.title=FULLNAMES[v.id]||title;
    a.innerHTML='<span class="coverpic"><svg aria-hidden="true"><use href="#yout"/></svg><img alt=""></span><span class="caption"></span>';
    a.lastElementChild.textContent=title;
    const pic=a.querySelector('img');
    pic.onerror=()=>{pic.remove()};
    pic.src=COVERS[v.id]||'https://i.ytimg.com/vi/'+v.id+'/mqdefault.jpg';
    a.style.setProperty('--turn',([6,3,-3,-6][i%4])+'deg');
    a.style.setProperty('--lean',(i<4?3:i>11?-3:0)+'deg');
    lookup(v,a);return a
  }
  function firework(x,y,points){
    if(RM)return;
    const cv=$('#firework'),c=cv.getContext('2d'),d=Math.min(devicePixelRatio,1.6),w=cv.clientWidth,h=cv.clientHeight;
    cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0);
    const rn=Math.random,colors=['#fffbea','#ffc34d','#ff7678','#86e6ff','#ffdd92','#fff4cc'];
    const parts=Array.from({length:245},(_,k)=>{
       const a=Math.PI*2*k/245,vel=(.3+rn()*.73)*Math.min(w,h)*.8;
       return {vx:Math.cos(a)*vel,vy:Math.sin(a)*vel,p:rn()*.12,c:colors[k%colors.length],r:rn()*2+1,life:.56+rn()*.64};
    });
    const t0=performance.now();cancelAnimationFrame(frameId);
    function step(now){
      c.clearRect(0,0,w,h);if(!dialog.open)return;
      const t=(now-t0)/1000;c.globalCompositeOperation='lighter';
      if(t<.5){
        const R=Math.max(2,190*t+.1),gl=c.createRadialGradient(x,y,0,x,y,R);
        gl.addColorStop(0,'#fffad7');gl.addColorStop(.35,'#ffd36cc2');gl.addColorStop(1,'#ffa73900');
        c.globalAlpha=Math.max(0,1-2*t);c.fillStyle=gl;c.fillRect(x-R,y-R,2*R,2*R)
      }
      for(let i=0;i<parts.length;i++){
        const p=parts[i],q=t-p.p;if(q<0||q>p.life)continue;
        const f=1-Math.exp(-q*3.6),f0=1-Math.exp(-Math.max(0,q-.032)*3.6);
        const X=x+p.vx*f,Y=y+p.vy*f+q*q*155;
        c.globalAlpha=(1-q/p.life)*(.65+.32*Math.cos(q*15+i));
        c.strokeStyle=p.c;c.fillStyle=p.c;c.lineWidth=p.r*.52;c.beginPath();c.moveTo(x+p.vx*f0,y+p.vy*f0+q*q*149);c.lineTo(X,Y);c.stroke();
        c.fillRect(X-1,Y-1,p.r,p.r);if(i%8===0){c.fillRect(X-5,Y,10,1);c.fillRect(X,Y-5,1,10)}
      }
      if(t<.88){
        let f=1-Math.pow(1-t/.88,3);
        for(let i=0;i<points.length;i++){
         const p=points[i];if(p.y>h+110)continue;
         c.globalAlpha=.7*(1-f);c.strokeStyle=colors[i%6];c.lineWidth=1.7;
         c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(p.x-x)*f*.48,y+(p.y-y)*f*.5-80*f,x+(p.x-x)*f,y+(p.y-y)*f);c.stroke()
        }
      }
      if(t<1.45)frameId=requestAnimationFrame(step);else c.clearRect(0,0,w,h)
    }
    frameId=requestAnimationFrame(step)
  }
  function draw(launch){
    const all=library[tier],choice=month.value;
    const videos=choice?all.filter(v=>v.group===choice):all,n=Math.ceil(videos.length/pagesize);
    const set=videos.slice(page*pagesize,page*pagesize+pagesize);
    list.replaceChildren(...set.map(tile));list.classList.toggle('partial',set.length!==16);
    $('#hubprice').textContent=tiers[tier];$('#hubcount').textContent=count(all.length);
    $('#hub .parcel').dataset.color=tier?'gold':'ruby';
    $('#libcount').textContent=videos.length?count(videos.length)+(tier&&extra.length===0?' · Freshers included':''):'No videos yet';
    if(!videos.length){list.innerHTML='<p style="grid-column:1/-1;text-align:center">No videos have been added yet.</p>'}
    $('.pages').hidden=n<=1;
    $('#pagecount').textContent=(page+1)+' / '+n;
    $('#earlier').disabled=page<=0;$('#later').disabled=page>=n-1;
    scrollbox.scrollTop=0;
    const rect=scrollbox.getBoundingClientRect();
    const x=launch?origin.x:innerWidth/2,y=launch?origin.y:rect.top+rect.height*.5;
    const points=Array.from(list.children).map(el=>{const b=el.getBoundingClientRect();return {x:b.x+b.width*.5,y:b.y+b.height*.5}});
    if(RM)return;
    firework(x,y,points);
    Array.from(list.children).forEach((el,i)=>{
      const dx=x-points[i].x,dy=y-points[i].y;
      if(points[i].y>innerHeight+110)return;
      const sign=dx>0?-1:1;
      el.animate([
        {opacity:0,transform:'translate3d('+dx+'px,'+dy+'px,-65px) rotateZ('+sign*70+'deg) rotateY(72deg) scale(.04)'},
        {offset:.14,opacity:1},
        {offset:.68,opacity:1,transform:'translate3d('+(-.033*dx)+'px,'+(-.033*dy-11)+'px,18px) rotateZ('+sign*3+'deg) scale(1.02)'},
        {opacity:1,transform:getComputedStyle(el).transform}
      ],{duration:launch?805:590,delay:(i*47)%140,fill:'backwards',easing:'cubic-bezier(.15,.65,.28,1)'});
    });
  }
  function change(k,launch=false){
   tier=k;page=0;
   tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(k===i)));
   const allow=tier&&months.length;
   month.hidden=!allow;month.replaceChildren(new Option('All videos',''));
   if(allow){for(let m of [...months,'Freshers'])month.add(new Option(m,m))}
   draw(launch)
  }
  function open(btn,k){
    if(dialog.open)return;
    clearTimeout(timer);trigger=btn;
    const b=btn.getBoundingClientRect();origin={x:b.left+b.width*.5,y:Math.max(0,Math.min(innerHeight,b.top+b.height*.5))};
    document.body.classList.add('hushed');dialog.showModal();close.focus({preventScroll:true});change(k,true);
  }
  tabs.forEach((b,i)=>{b.textContent=label[i]+' · '+tiers[i];b.onclick=()=>change(i)});
  month.onchange=()=>{page=0;draw(false)};
  $('#earlier').onclick=()=>{if(page>0){page--;draw(false)}};
  $('#later').onclick=()=>{page++;draw(false)};
  addEventListener('scroll',()=>{lastScroll=performance.now();clearTimeout(timer)},{passive:true});
  $$('.plan[data-plan]').forEach((panel,k)=>{
    const btn=panel.querySelector('.reveal');
    btn.querySelector('.viewcta span').textContent='View '+count(library[k].length);
    btn.onclick=()=>open(btn,k);
    // Only the price control triggers a hover preview. Scrolling past a card is safe.
    btn.addEventListener('pointerenter',e=>{
      if(e.pointerType!=='mouse'||dialog.open||!armed)return;
      clearTimeout(timer);timer=setTimeout(()=>{if(btn.matches(':hover')&&armed&&performance.now()-lastScroll>140)open(btn,k)},245)
    });
    btn.addEventListener('pointerleave',()=>clearTimeout(timer));
  });
  close.onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog||e.target===scrollbox||e.target===list)dialog.close()});
  dialog.addEventListener('close',()=>{
    document.body.classList.remove('hushed');cancelAnimationFrame(frameId);armed=false;clearTimeout(timer);clearTimeout(freedom);
    freedom=setTimeout(()=>armed=true,420);list.replaceChildren();trigger?.focus({preventScroll:true})
  });
});



if(SITE.hero.toolIcons==='off')$$('.gem').forEach(a=>a.hidden=true);
function briefData(arc,lang){
 const schema=['id','ship','sector','cargo','fuel'];
 const crewCols=['ship','pilot'];
 const literal=x=>typeof x==='number'?String(x):"'"+String(x).replaceAll("'","''")+"'";
 function load(name,rows){
   return 'INSERT INTO '+name+' VALUES '+rows.map(row=>'('+row.map(literal).join(',')+')').join(',')+';';
 }
 const flightLists=rows=>({ships:rows.map(r=>r[1]),sectors:rows.map(r=>r[2]),cargo:rows.map(r=>r[3]),fuel:rows.map(r=>r[4])});
 const inputs=[arc.sample,arc.check].map(rows=>lang==='sql'?
  'CREATE TABLE flights(id INTEGER PRIMARY KEY, ship TEXT, sector TEXT, cargo INTEGER, fuel INTEGER);'+
  'CREATE TABLE crew(ship TEXT PRIMARY KEY, pilot TEXT);'+load('flights',rows)+load('crew',arc.crew):JSON.stringify(flightLists(rows)));
 return {inputs,schema,crewCols,lists:flightLists(arc.sample)}
}
run('Space arcade',()=>{
 const arc=SITE.arcade,port=$('#playroom'),body=$('#playBody'),classic=$('#classic');
 let stop=()=>{},sourceBtn,session={},cache={},saved=true;
 const pageDrafts={py:{},sql:{}};
 const key='classeswithme.space.questions.v1';
 try{const data=JSON.parse(localStorage.getItem(key));if(data&&typeof data==='object'&&!Array.isArray(data))session=data}catch(e){saved=false}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(session))}catch(e){saved=false}};
 const solved=(lang,q)=>session[lang+'|'+q.title]===q.answer;
 function progress(){
  let done=0,total=0;
  for(const id of ['py','sql']){
   const n=arc[id].filter(q=>solved(id,q)).length,m=arc[id].length;
   $('#'+id+'Count').textContent=n?n+' of '+m+' solved':m+' questions';
   done+=n;total+=m
  }
  $('#totalDone').textContent=done+' / '+total+' solved';
  $('#earned').max=total;$('#earned').value=done
 }
 progress();
 classic.onclick=()=>{
  const closed=!$('#classicLab').hidden;
  $('#classicLab').hidden=closed;classic.setAttribute('aria-expanded',String(!closed));
  if(!closed){window.dispatchEvent(new Event('resize'));if($('#classicLab').getBoundingClientRect().bottom>innerHeight)classic.scrollIntoView({block:'start',behavior:RM?'auto':'smooth'})}
 };
 function leave(){
   stop();stop=()=>{};body.replaceChildren();document.body.classList.remove('docked');sourceBtn?.focus({preventScroll:true})
 }
 $('.exitPort').onclick=()=>port.close();port.addEventListener('close',leave);
 port.addEventListener('click',e=>{if(e.target===port){const r=port.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)port.close()}});
 for(const card of $$('.station')){
   const id=card.dataset.game;
   card.onclick=()=>{
    if(port.open)return;
    sourceBtn=card;port.dataset.game=id;$('#playTitle').textContent=card.querySelector('strong').textContent;
    document.body.classList.add('docked');
    if(id==='sql'||id==='py')sim(id);else if(id==='pairs')pairs();else meteors();
    port.showModal();port.scrollTop=0;
   };
   if(!RM&&matchMedia('(hover:hover)').matches){
    card.onpointermove=e=>{const r=card.getBoundingClientRect();card.style.setProperty('--spin',((e.clientX-r.left)/r.width-.5)*10+'deg');card.style.setProperty('--pitch',((e.clientY-r.top)/r.height-.5)*-10+'deg')};
    card.onpointerleave=()=>{card.style.removeProperty('--spin');card.style.removeProperty('--pitch')}
   }
 }
 // Download only the selected simulator, when it is first needed.
 // A plain script works on GitHub Pages and when index.html is opened locally.
 const pendingEngines=Object.create(null);
 function getEngine(lang){
   if(cache[lang])return Promise.resolve(cache[lang]);
   if(pendingEngines[lang])return pendingEngines[lang];
   const filename=lang==='sql'?'sqlite.js':'python.js';
   const error='Could not load '+filename+'. Check your connection and make sure cwm-assets is alongside index.html. Then try Run again.';
   pendingEngines[lang]=new Promise((resolve,reject)=>{
     const tag=document.createElement('script');
     const timer=setTimeout(()=>done(false),30000);
     function done(ok){
       clearTimeout(timer);
       tag.onload=tag.onerror=null;
       tag.remove();
       const data=tag.cwmEngine;
       if(ok&&data?.source&&data?.bytes?.length){
         cache[lang]=data;
         resolve(data);
       }else reject(new Error(error));
     }
     tag.onload=()=>done(true);
     tag.onerror=()=>done(false);
     tag.src='./cwm-assets/'+filename;
     document.head.append(tag);
   }).finally(()=>{delete pendingEngines[lang]});
   return pendingEngines[lang]
 }
 function sandbox(lang,job,finish){
   let stopped=false,terminate;
   getEngine(lang).then(()=>{
     if(!stopped)terminate=executeJob(lang,job,finish)
   }).catch(err=>{if(!stopped)finish({error:err.message})});
   return ()=>{stopped=true;if(terminate)terminate()}
 }
 // A fresh, isolated frame and worker executes each job.
 function executeJob(lang,job,finish){
  const frame=document.createElement('iframe');
  frame.hidden=true;frame.title='Local code execution';frame.setAttribute('sandbox','allow-scripts');
  const channel=new MessageChannel();let ended=false;
  const cancel=()=>{
    if(ended)return;ended=true;
    clearTimeout(timer);channel.port1.postMessage('stop');channel.port1.close();frame.remove()
  };
  const end=data=>{if(!ended){cancel();finish(data)}};
  const timer=setTimeout(()=>end({error:'Time limit reached. Check for an endless loop or a large result, then try again.'}),6500);
  channel.port1.onmessage=e=>end(e.data);
  frame.onload=()=>{if(!ended)frame.contentWindow.postMessage({...job,...cache[lang]},'*',[channel.port2])};
  frame.srcdoc=`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' blob:; worker-src blob:; connect-src 'none'"><script>
  window.onmessage=e=>{
   if(e.source!==parent||!e.ports[0])return;
   window.onmessage=null;
   const port=e.ports[0], {source,...job}=e.data;
   try{
    const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
    const worker=new Worker(url);
    const close=()=>{worker.terminate();URL.revokeObjectURL(url)};
    port.onmessage=close;
    worker.onerror=ev=>{port.postMessage({error:ev.message||'This browser could not start the simulator. Try a recent version of Chrome, Edge, Firefox or Safari.'});close()};
    worker.onmessage=ev=>{port.postMessage(ev.data);close()};
    worker.postMessage(job)
   }catch(err){port.postMessage({error:err.message})}
  }
  <\/script>`;
  document.body.append(frame);
  return cancel
 }
 function grid(header,rows){
  const cell=(v,k)=>'<'+k+'>'+esc(v===null?'NULL':String(v))+'</'+k+'>';
  return '<div class="dataWrap"><table><thead><tr>'+header.map(x=>cell(x,'th')).join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>cell(x,'td')).join('')+'</tr>').join('')+'</tbody></table></div>'+(rows.length?'':'<p>No rows returned.</p>')
 }
 const textout=r=>typeof r==='string'?'<pre>'+esc(r||'(no output)')+'</pre>':grid(r.header,r.rows);
 function sim(id){
   const sql=id==='sql',pool=arc[id],lang=sql?'SQL':'Python',data=briefData(arc,id),openAt=pool.findIndex(q=>!solved(id,q));
   let ix=Number.isInteger(session[id])&&pool[session[id]]&&!solved(id,pool[session[id]])?session[id]:Math.max(0,openAt),item,active=null;
   body.replaceChildren($('#simUI').content.cloneNode(true));
   const el=$('#source'),sel=$('#chooseQ'),log=$('#runOut'),status=$('#verdict'),go=$('#runCode'),next=$('#advance'),nums=$('#numbers'),side=$('.simSide');
   $('#editorLabel').textContent=sql?'mission.sql':'mission.py';
   $('#version').textContent=sql?'SQLite':'MicroPython';
   function number(){
     nums.textContent=Array.from({length:el.value.split('\n').length},(_,i)=>i+1).join('\n');nums.scrollTop=el.scrollTop;
   }
   el.onscroll=()=>nums.scrollTop=el.scrollTop;
   const note=(text,tone='')=>{status.dataset.tone=tone;status.textContent=text};
   const clear=()=>{note('Output');log.innerHTML='<p>Run your code to check it on two datasets.</p>'};
   const initialHTML=go.innerHTML;
   function cancel(){if(active)active();active=null;go.innerHTML=initialHTML;el.readOnly=false}
   stop=()=>{cancel();drafts[ix]=el.value};
   function options(){
     sel.innerHTML=pool.map((q,i)=>'<option value="'+i+'">'+(solved(id,q)?'✓ ':'')+(i+1)+'. '+esc(q.title)+'</option>').join('');
     sel.value=ix;$('#completed').textContent=solved(id,item)?'✓ Solved':'';
     $('#questionNum').textContent=pool.filter(q=>solved(id,q)).length+' / '+pool.length+' solved'
   }
   const drafts=pageDrafts[id];
   function move(i){
     cancel();if(item)drafts[ix]=el.value;
     ix=i;session[id]=ix;item=pool[ix];save();options();
     next.textContent=ix===pool.length-1?'First question':'Next question';
     $('#level').textContent=item.level;$('#qTitle').textContent=item.title;$('#brief').textContent=item.task;
     $('#transmit').innerHTML=sql?
      '<div class="tableName">flights <small>Sample data</small></div>'+grid(data.schema,arc.sample)+
      '<details class="crew" '+(/\bcrew\b/i.test(item.answer)?'open':'')+'><summary>crew</summary>'+grid(data.crewCols,arc.crew)+'</details>':
      '<div class="tableName">Input lists <small>Already loaded</small></div><pre>'+esc(item.variables.map(k=>k+' = '+JSON.stringify(data.lists[k]).replaceAll(',',', ')).join('\n'))+'</pre><p>Use the variables directly. Print the result with <code>print()</code>.</p>';
     $('#clue').open=false;$('#revealCode').open=false;$('#clue p').textContent=item.hint;$('#revealCode pre').textContent=item.answer;
     el.value=drafts[ix]??item.start;el.scrollTop=0;el.scrollLeft=0;number();clear();
     port.scrollTop=0;body.scrollTop=0;side.scrollTop=0;$('.simBench').scrollTop=0;
   }
   function runNow(){
     if(active){cancel();note('Run stopped.');return}
     const code=el.value;
     if(!code.trim()){note('Enter some code first.','bad');log.replaceChildren();el.focus();return}
     log.replaceChildren();note(cache[id]?'Checking both datasets…':'Loading '+lang+' and checking both datasets…');go.textContent='Stop';el.readOnly=true;
     active=sandbox(id,{inputs:data.inputs,answer:item.answer,code},result=>{
       cancel();log.replaceChildren();
       const {ok,error,target,output,feedback}=result||{};
       if(ok){
         session[id+'|'+item.title]=item.answer;save();options();progress();
         const all=pool.every(q=>solved(id,q));
         note(all?'✓ All '+lang+' questions solved!':'✓ Correct! Both datasets passed.','good');
       }else note(error?'Check your code':'Try again','bad');
       if(error)log.innerHTML='<pre class="err">'+esc(error)+'</pre>';
       if(feedback)log.innerHTML+='<p>'+esc(feedback)+'</p>';
       if(output!==undefined)log.innerHTML+='<h4>Your output</h4>'+textout(output);
       if(!ok&&target!==undefined&&!feedback?.includes('sample passed'))log.innerHTML+='<h4>Expected output</h4>'+textout(target);
       if(ok&&!saved)log.innerHTML+='<p>Progress stays in this tab while browser storage is unavailable.</p>';
       if(status.getBoundingClientRect().bottom>innerHeight-98)go.scrollIntoView({block:'center'})
     })
   }
   move(ix);
   sel.onchange=()=>move(Number(sel.value));next.onclick=()=>move((ix+1)%pool.length);
   $('#startOver').onclick=()=>{cancel();el.value=item.start;number();clear();el.focus()};
   $('#pasteSol').onclick=()=>{cancel();el.value=item.answer;number();clear();el.focus();el.scrollIntoView({block:'nearest'})};
   go.onclick=runNow;
   el.oninput=()=>{number();if(status.dataset.tone)clear()};
   el.onkeydown=e=>{
    if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();if(!active)runNow();return}
    if(e.key==='Enter'&&!sql&&!el.readOnly){
      const prev=el.value.slice(0,el.selectionStart).split('\n').pop(),spaces=prev.match(/^ */)[0]+(prev.trim().endsWith(':')?'    ':'');
      if(spaces){e.preventDefault();el.setRangeText('\n'+spaces,el.selectionStart,el.selectionEnd,'end');el.oninput()}
    }
   }
 }
 function shuffle(a){
   for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a
 }
 function pairs(){
   let waiting;
   stop=()=>clearTimeout(waiting);
   function start(){
     clearTimeout(waiting);
     const deck=shuffle(arc.pairs.slice()).slice(0,6);
     let first=null,matched=0,moves=0,locked=false;
     body.innerHTML='<div class="miniStats"><b id="pScore"></b><span id="matchBest"></span><button class="portBtn" id="shuffle">New round</button></div><p id="pBrief" role="status">Flip a purple code card and a blue meaning card to make a pair.</p><div class="pairboard"></div>';
     const board=$('.pairboard'),hint=$('#pBrief'),score=$('#pScore'),update=()=>{
       score.textContent=matched+' / '+deck.length+' pairs · '+moves+(moves===1?' move':' moves');
       $('#matchBest').textContent=session.match?'Best '+session.match+' moves':''
     };
     $('#shuffle').onclick=start; update();
     const choices=[0,1].map(side=>shuffle(deck.map((duo,idx)=>({idx,side,label:duo[side]}))));
     function reveal(b,item,on){b.classList.toggle('flip',on);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?item.label:b.dataset.label)}
     for(let a=0;a<deck.length;a++)for(const side of [0,1]){
       const item=choices[side][a],b=document.createElement('button');
       b.className='flipCard color'+side;
       b.dataset.label=(side?'Meaning card ':'Code card ')+(a+1);
       b.innerHTML='<span><i>'+(side?'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="14" cy="14" r="8"/><ellipse cx="14" cy="14" rx="14" ry="4" transform="rotate(-27 14 14)"/></svg>':'&lt;/&gt;')+'</i><b>'+esc(item.label)+'</b></span>';
       reveal(b,item,false);board.append(b);
       b.onclick=()=>{
         if(locked||b.disabled)return;
         if(first?.b===b){reveal(b,item,false);first=null;hint.textContent='Pick either card colour to start.';return}
         if(first?.item.side===side){reveal(first.b,first.item,false);first=null}
         reveal(b,item,true);
         if(!first){first={b,item};hint.textContent=side?'Find the purple code card.':'Find the blue meaning card.';return}
         moves++;const prev=first;first=null;
         if(item.idx===prev.item.idx){
           matched++;b.disabled=prev.b.disabled=true;
           hint.textContent='✓ '+deck[item.idx].join(' · ');
           if(matched===deck.length){
            session.match=Math.min(session.match||Infinity,moves);save();
            hint.textContent='All pairs matched in '+moves+' moves! Play another round for a fresh set.';
            $('#shuffle').textContent='Play again';$('#shuffle').focus({preventScroll:true})
           }
         }else{
           locked=true;hint.textContent='Different meanings. Remember these two and try again.';
           waiting=setTimeout(()=>{reveal(b,item,false);reveal(prev.b,prev.item,false);locked=false},1100)
         }
         update()
       }
     }
   }
   start()
 }
 function meteors(){
  const seconds=Math.max(4,Math.min(90,Number(arc.seconds)||12));
  let clock,wait,round,lives,hits,relaxed,paused,playing,deadline,remaining;
  const rand=n=>Math.floor(Math.random()*n);
  const cleanup=()=>{clearInterval(clock);clearTimeout(wait)};
  const meteorTask=i=>{
    const x=rand(10)+3,y=rand(9)+2,k=rand(6)+2,n=rand(8)+1;
    switch(i%6){
      case 0:return [x+' + '+y,x+y];
      case 1:return [x+' × '+y,x*y];
      case 2:return ['Mean of '+(x-k+5)+', '+(x+5)+', '+(x+k+5),x+5];
      case 3:return [10*n+'% of '+(10*y),n*y];
      case 4:return ['Median of '+shuffle([x,x+y,x+y+k]).join(', '),x+y];
      default:return [x*y+' ÷ '+y+' + '+k,x+k]
    }
  };
  const ship='<svg class="starship" viewBox="0 0 90 90"><defs><linearGradient id="hull"><stop stop-color="#658baa"/><stop offset=".45" stop-color="#fff"/><stop offset=".78" stop-color="#b9d0de"/><stop offset="1" stop-color="#456284"/></linearGradient></defs><path fill="#3fc4ff" d="m35 62 10 27 10-27Z"/><path fill="#c9ffff" d="m39 62 6 19 6-19Z"/><path d="M45 3 57 34 80 60 55 56 51 66 39 66 35 56 10 60 33 34Z" fill="url(#hull)" stroke="#f7fbff"/><path d="M33 34 35 56 10 60zm24 0-2 22 25 4z" fill="#f77438"/><path d="M45 20q-8 11-5 22l5 4 5-4q3-11-5-22" fill="#032134" stroke="#57e9ff"/><path d="M39 63h12" stroke="#36404e" stroke-width="5"/></svg>';
  function startScreen(last){
    cleanup();playing=false;paused=false;
    body.innerHTML='<div class="meteorIntro"><h3>'+(last||'Defend your ship')+'</h3><p>Blast 10 meteors with mental maths. Pick the correct answer before impact. You have three shields.</p><div class="startBtns"><button class="ignite" id="countdownPlay">Timed · '+seconds+'s each</button><button class="portBtn" id="zenPlay">Relaxed · No timer</button></div><p class="record"></p></div>';
    $('.record').textContent='Best hits   ·   Timed '+(session.timed||0)+' / 10   ·   Relaxed '+(session.relaxed||0)+' / 10';
    $('#countdownPlay').onclick=()=>start(false);$('#zenPlay').onclick=()=>start(true)
  }
  function start(easy){
    relaxed=easy;round=0;lives=3;hits=0;paused=false;
    body.innerHTML='<div class="miniStats"><b id="mScore"></b><span id="shield"></span><button class="portBtn" id="holdRound">Pause</button><button class="portBtn" id="again">Restart</button></div><div class="flightArea"><div id="rock"></div><div class="shotBeam"></div>'+ship+'<div id="equation"></div><div id="mTime"></div><div id="mBar"></div></div><div id="answers"></div><p id="respond" role="status"></p>';
    $('#holdRound').onclick=pause;$('#again').onclick=()=>startScreen();shoot()
  }
  function pause(){
   if(!playing)return;
   if(paused){deadline=performance.now()+remaining;paused=false}else{paused=true;remaining=Math.max(0,deadline-performance.now())}
   $('#holdRound').textContent=paused?'Resume':'Pause';$('.flightArea').classList.toggle('freeze',paused);
   $$('#answers button').forEach(b=>b.disabled=paused);
   $('#respond').textContent=paused?'Round paused.':relaxed?'Choose an answer when you are ready.':'Choose the answer or press 1, 2, 3 or 4.';
  }
  function score(){
    $('#mScore').textContent='Hits '+hits+' / 10';$('#shield').textContent='Shields '+lives+' / 3';
  }
  function shoot(){
    cleanup();playing=true;round++;score();
    const [question,correct]=meteorTask(round-1),options=new Set([correct]);
    while(options.size<4)options.add(Math.abs(correct+rand(13)-6));
    const card=$('.flightArea'),ans=$('#answers'),msg=$('#respond'),bar=$('#mBar'),rock=$('#rock');
    $('#holdRound').disabled=false;$('#equation').textContent=question;ans.replaceChildren();
    card.classList.remove('hit','miss');msg.textContent=relaxed?'Choose an answer when you are ready.':'Choose the answer or press 1, 2, 3 or 4.';
    function answer(val){
      if(!playing||paused)return;
      clearInterval(clock);playing=false;
      const good=val===correct;
      if(good)hits++;else lives--;
      score();card.classList.add(good?'hit':'miss');
      $('#holdRound').disabled=true;
      msg.textContent=good?'Direct hit! '+question+' = '+correct:(val===null?'Time up. ':'Shield lost. ')+question+' = '+correct;
      $$('#answers button').forEach(b=>{b.disabled=true;b.classList.toggle('right',+b.dataset.n===correct);b.classList.toggle('wrong',!good&&+b.dataset.n===val)});
      const key=relaxed?'relaxed':'timed';session[key]=Math.max(session[key]||0,hits);save();
      wait=setTimeout(()=>{if(hits===10||!lives)startScreen((hits===10?'Sector cleared! ':'Mission over. ')+hits+' / 10 hits');else shoot()},good?940:2050)
    }
    for(const [i,val] of shuffle([...options]).entries()){
      const b=document.createElement('button');b.innerHTML='<small>'+(i+1)+'</small>'+val;b.dataset.n=val;b.onclick=()=>answer(val);ans.append(b)
    }
    deadline=performance.now()+1000*seconds;
    function update(){
      if(paused||!playing)return;
      const ms=deadline-performance.now(),f=relaxed?1:Math.max(0,ms/(seconds*1000));
      $('#mTime').textContent=relaxed?'Relaxed':Math.max(0,Math.ceil(ms/1000))+'s';
      bar.style.transform='scaleX('+f+')';rock.style.top=(RM?29:20+39*(1-f))+'%';
      if(!relaxed&&ms<=0)answer(null)
    }
    update();if(!relaxed)clock=setInterval(update,45)
  }
  const keys=e=>{if(playing&&!paused&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&/^[1-4]$/.test(e.key))$$('#answers button')[Number(e.key)-1]?.click()};
  const hide=()=>{if(document.hidden&&playing&&!paused)pause()};
  document.addEventListener('visibilitychange',hide);port.addEventListener('keydown',keys);
  stop=()=>{cleanup();port.removeEventListener('keydown',keys);document.removeEventListener('visibilitychange',hide)};
  startScreen()
 }
});

})();

};
