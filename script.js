// ─────────────────────────────────────────
// KOHET MANUALE — Cirih (Zürich)
// Lexuar nga Imsakija IKD 2026 / 1447 H
// Imsak = Syfyri (E KUQE) | Aksham = Iftari (E GJELBËR)
// ─────────────────────────────────────────
const TIMES = [
  { day:1,  label:"19 Shk", syfyr:"05:41", iftar:"18:00" },
  { day:2,  label:"20 Shk", syfyr:"05:40", iftar:"18:02" },
  { day:3,  label:"21 Shk", syfyr:"05:38", iftar:"18:04" },
  { day:4,  label:"22 Shk", syfyr:"05:36", iftar:"18:05" },
  { day:5,  label:"23 Shk", syfyr:"05:35", iftar:"18:07" },
  { day:6,  label:"24 Shk", syfyr:"05:33", iftar:"18:08" },
  { day:7,  label:"25 Shk", syfyr:"05:31", iftar:"18:10" },
  { day:8,  label:"26 Shk", syfyr:"05:29", iftar:"18:11" },
  { day:9,  label:"27 Shk", syfyr:"05:28", iftar:"18:13" },
  { day:10, label:"28 Shk", syfyr:"05:26", iftar:"18:14" },
  { day:11, label:"01 Mar", syfyr:"05:24", iftar:"18:16" },
  { day:12, label:"02 Mar", syfyr:"05:22", iftar:"18:17" },
  { day:13, label:"03 Mar", syfyr:"05:20", iftar:"18:19" },
  { day:14, label:"04 Mar", syfyr:"05:18", iftar:"18:20" },
  { day:15, label:"05 Mar", syfyr:"05:16", iftar:"18:22" },
  { day:16, label:"06 Mar", syfyr:"05:14", iftar:"18:23" },
  { day:17, label:"07 Mar", syfyr:"05:12", iftar:"18:24" },
  { day:18, label:"08 Mar", syfyr:"05:10", iftar:"18:26" },
  { day:19, label:"09 Mar", syfyr:"05:08", iftar:"18:27" },
  { day:20, label:"10 Mar", syfyr:"05:06", iftar:"18:29" },
  { day:21, label:"11 Mar", syfyr:"05:04", iftar:"18:30" },
  { day:22, label:"12 Mar", syfyr:"05:02", iftar:"18:32" },
  { day:23, label:"13 Mar", syfyr:"05:00", iftar:"18:33" },
  { day:24, label:"14 Mar", syfyr:"04:58", iftar:"18:35" },
  { day:25, label:"15 Mar", syfyr:"04:56", iftar:"18:36" },
  { day:26, label:"16 Mar", syfyr:"04:54", iftar:"18:38" },
  { day:27, label:"17 Mar", syfyr:"04:52", iftar:"18:39" },
  { day:28, label:"18 Mar", syfyr:"04:49", iftar:"18:40" },
  { day:29, label:"19 Mar", syfyr:"04:47", iftar:"18:42" },
];

// Datat reale
const RAMADAN_DATES = [
  new Date(2026,1,19), new Date(2026,1,20), new Date(2026,1,21),
  new Date(2026,1,22), new Date(2026,1,23), new Date(2026,1,24),
  new Date(2026,1,25), new Date(2026,1,26), new Date(2026,1,27),
  new Date(2026,1,28), new Date(2026,2,1),  new Date(2026,2,2),
  new Date(2026,2,3),  new Date(2026,2,4),  new Date(2026,2,5),
  new Date(2026,2,6),  new Date(2026,2,7),  new Date(2026,2,8),
  new Date(2026,2,9),  new Date(2026,2,10), new Date(2026,2,11),
  new Date(2026,2,12), new Date(2026,2,13), new Date(2026,2,14),
  new Date(2026,2,15), new Date(2026,2,16), new Date(2026,2,17),
  new Date(2026,2,18), new Date(2026,2,19),
];

// Nderto calendarData
var calendarData = TIMES.map(function(t, i) {
  return {
    day:   t.day,
    date:  RAMADAN_DATES[i],
    label: t.label,
    syfyr: t.syfyr,
    iftar: t.iftar,
  };
});

var countdownTimer = null;

// ─────────────────────────────────────────
// YJET (të lehta)
// ─────────────────────────────────────────
function createStars() {
  var wrap = document.getElementById("stars");
  for (var i = 0; i < 60; i++) {
    var s = document.createElement("div");
    s.className = "star";
    var sz = Math.random() * 3 + 1;
    s.style.cssText = "width:"+sz+"px;height:"+sz+"px;top:"+(Math.random()*100)+"%;left:"+(Math.random()*100)+"%;animation-delay:"+(Math.random()*5)+"s;animation-duration:"+(2+Math.random()*3)+"s;";
    wrap.appendChild(s);
  }
}

// ─────────────────────────────────────────
// GJEJ DITEN E SOTME
// ─────────────────────────────────────────
function getTodayEntry() {
  var now = new Date();
  for (var i = 0; i < calendarData.length; i++) {
    var e = calendarData[i];
    if (e.date.getFullYear() === now.getFullYear() &&
        e.date.getMonth()    === now.getMonth()    &&
        e.date.getDate()     === now.getDate()) return e;
  }
  return null;
}

function toTodayDate(hhmm) {
  var p = hhmm.split(":");
  var d = new Date();
  d.setHours(parseInt(p[0]), parseInt(p[1]), 0, 0);
  return d;
}

function fmtMs(ms) {
  if (ms <= 0) return "00:00:00";
  var s  = Math.floor(ms/1000);
  var hh = Math.floor(s/3600);
  var mm = Math.floor((s%3600)/60);
  var ss = s%60;
  return hh+":"+String(mm).padStart(2,"0")+":"+String(ss).padStart(2,"0");
}

function fmtMsShort(ms) {
  if (ms <= 0) return "";
  var s  = Math.floor(ms/1000);
  var hh = Math.floor(s/3600);
  var mm = Math.floor((s%3600)/60);
  if (hh>0&&mm>0) return hh+"h "+mm+"min";
  if (hh>0) return hh+"h";
  return mm+"min";
}

// ─────────────────────────────────────────
// COUNTDOWN SOT
// ─────────────────────────────────────────
function updateTodayAndCountdown() {
  var entry = getTodayEntry();
  var now   = new Date();

  var opts = { weekday:"long", day:"numeric", month:"long", year:"numeric" };
  document.getElementById("today-date").textContent = now.toLocaleDateString("sq-MK", opts);

  var label = document.getElementById("cd-label");
  var clock = document.getElementById("cd-clock");
  var sub   = document.getElementById("cd-sub");

  if (!entry) {
    document.getElementById("today-syfyr").textContent = "--:--";
    document.getElementById("today-iftar").textContent = "--:--";

    var first      = calendarData[0];
    var firstParts = first.syfyr.split(":");
    var firstImsak = new Date(first.date);
    firstImsak.setHours(parseInt(firstParts[0]), parseInt(firstParts[1]), 0, 0);
    var msToRam = firstImsak - now;

    if (msToRam > 0) {
      label.textContent = "🌙 KOHA DERI NE FILLIM TE RAMAZANIT";
      clock.textContent = fmtMs(msToRam);
      clock.style.color = "#0d9488";
      sub.textContent   = "Imsaku i ditës së parë: " + first.syfyr + "  •  Iftari: " + first.iftar;
    } else {
      label.textContent = "Ramazani filloi! Ramazan Mubarek! 🎉";
      clock.textContent = "";
      sub.textContent   = "";
    }
    updateCalendarRemaining();
    return;
  }

  document.getElementById("today-syfyr").textContent = entry.syfyr;
  document.getElementById("today-iftar").textContent = entry.iftar;

  var syfyrT  = toTodayDate(entry.syfyr);
  var iftarT  = toTodayDate(entry.iftar);
  var msIftar = iftarT - now;
  var msSyfyr = syfyrT - now;

  if (msSyfyr > 0) {
    label.textContent = "⏰ KOHA DERI NË IMSAK / SYFYR";
    clock.textContent = fmtMs(msSyfyr);
    clock.style.color = "#ef4444";
    sub.textContent   = "Imsaku nis në " + entry.syfyr + "  •  Iftari sot në " + entry.iftar;
  } else if (msIftar > 0) {
    label.textContent = "🌙 KOHA DERI NË AKSHAM / IFTAR";
    clock.textContent = fmtMs(msIftar);
    clock.style.color = "#0d9488";
    sub.textContent   = "Iftari është në " + entry.iftar;
  } else {
    var tom = new Date(now); tom.setDate(now.getDate()+1);
    var tomorrow = null;
    for (var i=0; i<calendarData.length; i++) {
      var e = calendarData[i];
      if (e.date.getFullYear()===tom.getFullYear()&&e.date.getMonth()===tom.getMonth()&&e.date.getDate()===tom.getDate()) { tomorrow=e; break; }
    }
    if (tomorrow) {
      var nextS  = new Date(syfyrT.getTime()+24*60*60*1000);
      var msNext = nextS - now;
      label.textContent = "✨ DERI NË IMSAKUN E NESËRM";
      clock.textContent = fmtMs(msNext);
      clock.style.color = "#ef4444";
      sub.textContent   = "Imsak nesër: "+tomorrow.syfyr+"  •  Iftar nesër: "+tomorrow.iftar;
    } else {
      label.textContent = "🌙 Ramazani mbaroi. Bajram Sherif! 🎉";
      clock.textContent = "";
      sub.textContent   = "";
    }
  }
  updateCalendarRemaining();
}

function getRemainingText(entry) {
  var now           = new Date();
  var todayMidnight = new Date(now); todayMidnight.setHours(0,0,0,0);
  var entryMidnight = new Date(entry.date); entryMidnight.setHours(0,0,0,0);
  var isToday  = entryMidnight.getTime()===todayMidnight.getTime();
  var isPast   = entryMidnight < todayMidnight;
  var isFuture = entryMidnight > todayMidnight;

  if (isPast) return {text:"✅ Kaloi", cls:""};
  if (isToday) {
    var syfyrT  = toTodayDate(entry.syfyr);
    var iftarT  = toTodayDate(entry.iftar);
    var msIftar = iftarT-now;
    var msSyfyr = syfyrT-now;
    if (msSyfyr>0) return {text:"🌙 Imsak\n"+fmtMsShort(msSyfyr), cls:"active-rem"};
    if (msIftar>0) return {text:"🌅 Iftar\n"+fmtMsShort(msIftar), cls:"active-rem"};
    return {text:"✅ Kaloi", cls:""};
  }
  if (isFuture) {
    var diff = Math.round((entryMidnight-todayMidnight)/(86400*1000));
    if (diff===1) return {text:"Nesër", cls:""};
    return {text:diff+" ditë", cls:""};
  }
  return {text:"", cls:""};
}

function updateCalendarRemaining() {
  for (var i=0; i<calendarData.length; i++) {
    var cell = document.getElementById("rem-"+i);
    if (!cell) continue;
    var r = getRemainingText(calendarData[i]);
    cell.innerHTML = r.text.split("\n").map(function(l){return "<span class='rem-line'>"+l+"</span>";}).join("");
    cell.className = "cal-rem"+(r.cls?" "+r.cls:"");
  }
}

function renderCalendar() {
  var list = document.getElementById("cal-list");
  list.innerHTML = "";
  var now           = new Date();
  var todayMidnight = new Date(now); todayMidnight.setHours(0,0,0,0);

  for (var i=0; i<calendarData.length; i++) {
    var entry        = calendarData[i];
    var entryMidnight = new Date(entry.date); entryMidnight.setHours(0,0,0,0);
    var isToday  = entryMidnight.getTime()===todayMidnight.getTime();
    var isPast   = entryMidnight<todayMidnight;
    var isKadir  = (i===25); // Dita 26 = 16 Mars = Nata e Kadrit

    var row = document.createElement("div");
    row.className = "cal-row"+
      (isToday?" is-today":"")+
      (isPast?" is-past":" is-future")+
      (isKadir?" is-kadir":"");

    var r = getRemainingText(entry);
    var remHtml = r.text.split("\n").map(function(l){return "<span class='rem-line'>"+l+"</span>";}).join("");

    row.innerHTML =
      "<span class='cal-num'>"+entry.day+"</span>"+
      "<span class='cal-date'>"+entry.label+(isToday?" ⭐":"")+(isKadir?" ✨":"")+"</span>"+
      "<span class='cal-syfyr'>"+entry.syfyr+"</span>"+
      "<span class='cal-iftar'>"+entry.iftar+"</span>"+
      "<span class='cal-rem "+r.cls+"' id='rem-"+i+"'>"+remHtml+"</span>";

    list.appendChild(row);
  }
}

// NISJA
createStars();
renderCalendar();
updateTodayAndCountdown();
countdownTimer = setInterval(function(){ updateTodayAndCountdown(); }, 1000);