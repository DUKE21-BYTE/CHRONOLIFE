/**
 * ChronoLife - Measure Your Existence
 * Logic for calculating and displaying life metrics.
 */

// --- Constants ---
const AVG_LIFE_EXPECTANCY_YEARS = 80;
const EARTH_ORBITAL_SPEED_KMH = 107200; // Average speed of Earth around Sun
const SOLAR_SYSTEM_SPEED_KMH = 828000; // Speed of Solar System in Milky Way
const AVG_HEART_RATE_BPM = 80;
const AVG_BREATH_RATE_BPM = 16;
const AVG_SLEEP_HOURS_PER_DAY = 7.7; // Global average approximation

// --- Helper Functions ---

/**
 * Formats a number with commas (e.g., 1,234,567)
 */
function formatNumber(num) {
  return new Intl.NumberFormat("en-US").format(Math.floor(num));
}

/**
 * Calculates raw time difference between two dates
 */
function getTimeStats(dobDate) {
  const now = new Date();
  const diff = now - dobDate; // milliseconds

  const seconds = diff / 1000;
  const minutes = seconds / 60;
  const hours = minutes / 60;
  const days = hours / 24;
  const years = days / 365.25;

  return { diff, seconds, minutes, hours, days, years };
}

/**
 * Get user data from LocalStorage
 */
function getUserData() {
  const name = localStorage.getItem("chrono_name");
  const dob = localStorage.getItem("chrono_dob");
  if (!dob) return null;
  return { name, dob: new Date(dob) };
}

// --- Page Initializers ---

/**
 * Logic for index.html (Landing Page)
 */
function initLanding() {
  const nameInput = document.getElementById("userName");
  const dobInput = document.getElementById("userDob");
  const calcBtn = document.getElementById("calculateBtn");

  if (calcBtn) {
    calcBtn.addEventListener("click", () => {
      const name = nameInput.value.trim();
      const dob = dobInput.value;

      if (!dob) {
        alert("Please enter your temporal origin (Date of Birth).");
        return;
      }

      localStorage.setItem("chrono_name", name || "Traveler");
      localStorage.setItem("chrono_dob", dob);

      // Animate out or just redirect
      calcBtn.innerHTML = "CALCULATING...";
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 500);
    });
  }
}

/**
 * Logic for dashboard.html and habits.html
 */
function initDashboard() {
  const userData = getUserData();
  if (!userData) {
    window.location.href = "index.html";
    return;
  }

  // Elements
  const els = {
    days: document.getElementById("daysAlive"),
    hours: document.getElementById("hoursAlive"),
    minutes: document.getElementById("minutesAlive"),
    seconds: document.getElementById("secondsAlive"),
    progressPct: document.getElementById("lifeProgressPct"),
    progressBar: document.getElementById("lifeProgressBar"),
    orbital: document.getElementById("statOrbital"),
    sunrises: document.getElementById("statSunrises"),
    martian: document.getElementById("statMartian"),
    blinks: document.getElementById("statBlinks"),
    steps: document.getElementById("statSteps"),
    hair: document.getElementById("statHair"),
    blood: document.getElementById("statBlood"),
  };

  // Constants for "Fun Facts"
  const BLINKS_PER_MIN = 15;
  const STEPS_PER_DAY = 4000; // Conservative average
  const HAIR_GROWTH_MM_DAY = 0.44; // Approx 0.44mm/day
  const BLOOD_PUMPED_LITER_DAY = 7500; // Approx 7500L/day
  const MARS_YEAR_IN_EARTH_DAYS = 687;

  function updateStats() {
    const stats = getTimeStats(userData.dob);

    // Core Counters
    if (els.days) els.days.innerText = formatNumber(stats.days);
    if (els.hours) els.hours.innerText = formatNumber(stats.hours);
    if (els.minutes) els.minutes.innerText = formatNumber(stats.minutes);
    if (els.seconds) els.seconds.innerText = formatNumber(stats.seconds);

    // Progress
    if (els.progressPct && els.progressBar) {
      const pct = (stats.years / AVG_LIFE_EXPECTANCY_YEARS) * 100;
      const pctFixed = pct.toFixed(5); // high precision for "live" feel
      els.progressPct.innerText = pct.toFixed(1);
      els.progressBar.style.width = `${Math.min(pct, 100)}%`;
    }

    // Perspective Stats
    // Orbital Travel: Hours alive * Speed (Millions of km)
    if (els.orbital) {
      const dist = stats.hours * EARTH_ORBITAL_SPEED_KMH;
      els.orbital.innerText = (dist / 1000000).toFixed(1);
    }

    // Sunrises: equal to Days
    if (els.sunrises) els.sunrises.innerText = formatNumber(stats.days);

    // Martian Age
    if (els.martian) {
        const marsYears = stats.days / MARS_YEAR_IN_EARTH_DAYS;
        els.martian.innerText = marsYears.toFixed(2);
    }

    // --- Vital Trivia ---
    
    // Blinks
    if (els.blinks) {
        const totalBlinks = stats.minutes * BLINKS_PER_MIN;
        els.blinks.innerText = (totalBlinks / 1000000).toFixed(2) + "M";
    }

    // Steps
    if (els.steps) {
        const totalSteps = stats.days * STEPS_PER_DAY;
        els.steps.innerText = (totalSteps / 1000000).toFixed(2) + "M";
    }

    // Hair Growth (Meters)
    if (els.hair) {
        const growthMm = stats.days * HAIR_GROWTH_MM_DAY;
        els.hair.innerText = (growthMm / 1000).toFixed(2) + "m";
    }

    // Blood Pumped (Mega Liters)
    if (els.blood) {
        const liters = stats.days * BLOOD_PUMPED_LITER_DAY;
        els.blood.innerText = (liters / 1000000).toFixed(2) + "ML";
    }
  }

  // Initial update
  updateStats();

  // Live update loop (every second mostly)
  setInterval(updateStats, 1000);
}

/**
 * Logic for milestones.html
 */
function initMilestones() {
    const userData = getUserData();
    if (!userData) {
      window.location.href = "index.html";
      return;
    }
  
    // --- Life Card Preview Updates ---
    const cardName = document.getElementById("cardName");
    const cardDays = document.getElementById("cardDays");
    const cardProgress = document.getElementById("cardProgress");
    const cardProgressBar = document.getElementById("cardProgressBar");
  
    if (cardName) cardName.innerText = userData.name.toUpperCase();
    
    // Initial static calc for card
    let stats = getTimeStats(userData.dob);
    if (cardDays) cardDays.innerText = formatNumber(stats.days);
    if (cardProgress && cardProgressBar) {
      const pct = (stats.years / AVG_LIFE_EXPECTANCY_YEARS) * 100;
      cardProgress.innerText = pct.toFixed(1);
      cardProgressBar.style.width = `${Math.min(pct, 100)}%`;
    }
  
    // --- Milestone Calculations ---
  
    // 1. Next 10k Day Milestone
    // Find the next 10,000 day mark (e.g. 10k, 20k, 30k)
    const daysAlive = stats.days;
    const next10kMark = (Math.floor(daysAlive / 10000) + 1) * 10000;
    const daysTo10k = next10kMark - daysAlive;
    const dateOf10k = new Date(userData.dob.getTime() + (next10kMark * 24 * 60 * 60 * 1000));
  
    // DOM Elements for 10k
    const m1Title = document.getElementById('m1Title');
    const m1Eta = document.getElementById('m1Eta');
    const m1Days = document.getElementById('m1Days');
    const m1Hrs = document.getElementById('m1Hrs');
    const m1Min = document.getElementById('m1Min');
    const m1Sec = document.getElementById('m1Sec');
    const m1Bar = document.getElementById('m1ProgressBar');
  
    if (m1Title) m1Title.innerText = `NEXT ${next10kMark / 1000}K DAY`;
    if (m1Eta) m1Eta.innerText = dateOf10k.toDateString();
  
    // 2. Next Lunar Birthday (using simplified synodic month ~29.53 days)
    // Milestone every 100 lunar cycles? or just next cycle? Let's do next multiple of 100 cycles to make it significant.
    const LUNAR_CYCLE_DAYS = 29.53059;
    const lunarCyclesAlive = daysAlive / LUNAR_CYCLE_DAYS;
    // Next major lunar milestone (every 100 cycles)
    const nextLunarMark = (Math.floor(lunarCyclesAlive / 100) + 1) * 100;
    const daysToLunar = (nextLunarMark * LUNAR_CYCLE_DAYS) - daysAlive;
    const m2Days = document.getElementById('m2Days');
  
    // 3. Next Billionth Second
    // 1 Billion seconds ~ 31.7 years.
    const secsAlive = stats.seconds;
    const BILLION = 1000000000;
    const nextBillionMark = (Math.floor(secsAlive / BILLION) + 1) * BILLION;
    const secsToBillion = nextBillionMark - secsAlive;
    const daysToBillion = secsToBillion / (60*60*24);
    
    const m3Title = document.getElementById('m3Title');
    const m3Days = document.getElementById('m3Days');
  
    if (m3Title) m3Title.innerText = `NEXT ${nextBillionMark / BILLION} BILLIONTH SEC`;
  
    // Update Loop for Countdown
    function updateMilestones() {
        const now = new Date();
        const currentDiff = now - userData.dob;
        
        // 1. Update 10k Countdown
        // Recalculate exact diff to the target date
        const timeTo10k = dateOf10k - now; // ms
        
        if (timeTo10k > 0) {
            const d = Math.floor(timeTo10k / (1000 * 60 * 60 * 24));
            const h = Math.floor((timeTo10k % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((timeTo10k % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((timeTo10k % (1000 * 60)) / 1000);
            
            if(m1Days) m1Days.innerText = d;
            if(m1Hrs) m1Hrs.innerText = h;
            if(m1Min) m1Min.innerText = m;
            if(m1Sec) m1Sec.innerText = s;

            // Progress bar (last 100 days stretch? or % of the 10k block?)
            // Let's do % of the current 10k block
            const prev10kMark = next10kMark - 10000;
            const daysInBlock = daysAlive - prev10kMark;
            const pct = (daysInBlock / 10000) * 100;
            if(m1Bar) m1Bar.style.width = `${pct}%`;
        }
  
        // 2. Update Lunar
        const currentDaysAlive = currentDiff / (1000*60*60*24);
        const currentLunarDiff = (nextLunarMark * LUNAR_CYCLE_DAYS) - currentDaysAlive;
        if(m2Days) m2Days.innerText = Math.floor(currentLunarDiff);
  
        // 3. Update Billionth Sec
        const currentSecsAlive = currentDiff / 1000;
        const currentSecsToBillion = nextBillionMark - currentSecsAlive;
        const currentDaysToBillion = currentSecsToBillion / (60*60*24);
        if(m3Days) m3Days.innerText = Math.floor(currentDaysToBillion);
    }
  
    updateMilestones();
    setInterval(updateMilestones, 1000);
  }
