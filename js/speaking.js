const microcopies = [
      "Making mistakes is the clearest sign that learning is happening.",
      "Your effort already counts as success.",
      "Breathe. You are still in control.",
      "You do not need perfect English to communicate well.",
      "A pause is not failure. It is thinking time.",
      "Step by step is still progress.",
      "Your voice deserves space and patience.",
      "Confidence grows through practice, not pressure."
    ];
    document.getElementById("microcopy").textContent = microcopies[Math.floor(Math.random() * microcopies.length)];

    const topicsData = [
      { title: "Advertising", color: "bg-[rgba(220,214,255,.55)]", icon: "📣", prompts: [
        "Discuss whether advertising influences the way people buy things nowadays.",
        "Explain if advertising aimed at children should be limited and why.",
        "Describe how social media advertising has changed consumer habits.",
        "Talk about whether famous people should be used to promote products.",
        "Discuss the advantages and disadvantages of personalised online advertising."
      ]},
      { title: "Environment", color: "bg-[rgba(215,245,234,.60)]", icon: "🌍", prompts: [
        "Discuss what individuals can do to reduce environmental damage in daily life.",
        "Explain whether governments or citizens have more responsibility for protecting the environment.",
        "Talk about the impact of climate change on future generations.",
        "Discuss whether recycling is enough to solve environmental problems.",
        "Explain how schools could educate students to be more environmentally responsible."
      ]},
      { title: "Health", color: "bg-[rgba(215,235,255,.65)]", icon: "🩺", prompts: [
        "Describe what a healthy lifestyle means to you in modern life.",
        "Discuss whether people today are more health-conscious than in the past.",
        "Explain the effects of stress on health and how it can be reduced.",
        "Talk about whether schools should do more to promote healthy habits.",
        "Discuss the role of technology in helping people look after their health."
      ]},
      { title: "Education", color: "bg-[rgba(255,230,207,.65)]", icon: "🎓", prompts: [
        "Discuss whether homework is still necessary in the 21st century.",
        "Explain the main qualities that make a good teacher.",
        "Talk about the advantages and disadvantages of online learning.",
        "Discuss whether exams are the best way to evaluate students.",
        "Explain how schools can prepare students better for adult life."
      ]},
      { title: "New Technologies", color: "bg-[rgba(220,214,255,.50)]", icon: "💻", prompts: [
        "Discuss the main benefits and drawbacks of artificial intelligence in daily life.",
        "Explain how smartphones have changed the way people communicate.",
        "Talk about whether new technologies make people more independent or more dependent.",
        "Discuss whether technology improves the quality of life for everyone equally.",
        "Explain how future technologies may change work or education."
      ]},
      { title: "Travel and Tourism", color: "bg-[rgba(215,235,255,.55)]", icon: "✈️", prompts: [
        "Discuss the benefits of travelling abroad for young people.",
        "Explain whether tourism has a positive or negative effect on local communities.",
        "Talk about the advantages and disadvantages of low-cost travel.",
        "Discuss whether people learn more from travelling than from formal education.",
        "Explain how tourism could become more sustainable in the future."
      ]},
      { title: "Work and Employment", color: "bg-[rgba(215,245,234,.55)]", icon: "💼", prompts: [
        "Discuss the most important factors when choosing a job.",
        "Explain whether working from home is better than working in an office.",
        "Talk about how technology is changing the world of work.",
        "Discuss whether job satisfaction is more important than salary.",
        "Explain what skills young people need to succeed in the modern workplace."
      ]},
      { title: "Social Media", color: "bg-[rgba(255,220,229,.55)]", icon: "📱", prompts: [
        "Discuss whether social media has improved or damaged communication.",
        "Explain the effect of social media on young people’s self-image.",
        "Talk about whether people share too much personal information online.",
        "Discuss the role of social media in spreading news and opinions.",
        "Explain whether social media should be more strictly regulated."
      ]},
      { title: "Culture and Entertainment", color: "bg-[rgba(255,230,207,.58)]", icon: "🎭", prompts: [
        "Discuss why films and series are such an important part of modern culture.",
        "Explain whether reading books is still as relevant as it used to be.",
        "Talk about the advantages and disadvantages of streaming platforms.",
        "Discuss how cultural events can benefit a town or city.",
        "Explain whether entertainment today is more varied than in the past."
      ]},
      { title: "Living in Society", color: "bg-[rgba(220,214,255,.45)]", icon: "🏙️", prompts: [
        "Discuss whether city life is better than life in the countryside.",
        "Explain the main challenges young adults face in society today.",
        "Talk about the importance of volunteering and helping the community.",
        "Discuss whether modern life makes people feel more connected or more isolated.",
        "Explain what changes could improve the quality of life in your area."
      ]}
    ];

    let selectedTopic = null;
    let selectedPrompt = null;
    let timerInterval = null;
    let seconds = 0;
    let isPaused = false;
    let recognition = null;
    let transcriptText = "";
    let finalTranscriptAccumulated = "";
    const speechSupported = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    let mediaRecorder = null;
    let mediaStream = null;
    let audioChunks = [];
    let audioBlob = null;
    let audioUrl = null;

    const screens = {
      home: document.getElementById("screen-home"),
      topics: document.getElementById("screen-topics"),
      prompts: document.getElementById("screen-prompts"),
      practice: document.getElementById("screen-practice"),
      feedback: document.getElementById("screen-feedback")
    };

    const topicsGrid = document.getElementById("topicsGrid");
    const promptsGrid = document.getElementById("promptsGrid");
    const promptsTitle = document.getElementById("promptsTitle");
    const promptsSubtitle = document.getElementById("promptsSubtitle");
    const practiceTopic = document.getElementById("practiceTopic");
    const practiceTask = document.getElementById("practiceTask");
    const transcriptEl = document.getElementById("transcript");
    const timerEl = document.getElementById("timer");
    const speechStatus = document.getElementById("speechStatus");
    const panicBox = document.getElementById("panicBox");
    const startBtn = document.getElementById("startBtn");
    const stopBtn = document.getElementById("stopBtn");
    const panicBtn = document.getElementById("panicBtn");
    const resumeBtn = document.getElementById("resumeBtn");
    const finalTranscriptEl = document.getElementById("finalTranscript");
    const strengthsList = document.getElementById("strengthsList");
    const tipsList = document.getElementById("tipsList");
    const fbTopic = document.getElementById("fbTopic");
    const fbTime = document.getElementById("fbTime");
    const revealAudioBtn = document.getElementById("revealAudioBtn");
    const downloadBtn = document.getElementById("downloadBtn");
    const audioPlayback = document.getElementById("audioPlayback");
    const continueBtn = document.getElementById("continueBtn");
    const skipBreathingBtn = document.getElementById("skipBreathingBtn");
    const breathLabel = document.getElementById("breathLabel");
    const breathCount = document.getElementById("breathCount");

    let breathCycleCompleted = false;
    const breathPhases = [
      { label: "Breathe in", duration: 4 },
      { label: "Hold", duration: 2 },
      { label: "Breathe out", duration: 6 }
    ];

    function startBreathingLoop() {
      let phaseIndex = 0;
      let remaining = breathPhases[0].duration;
      breathLabel.textContent = breathPhases[0].label;
      breathCount.textContent = remaining;
      setInterval(() => {
        remaining--;
        if (remaining <= 0) {
          phaseIndex = (phaseIndex + 1) % breathPhases.length;
          remaining = breathPhases[phaseIndex].duration;
          if (phaseIndex === 0) {
            breathCycleCompleted = true;
            continueBtn.disabled = false;
            skipBreathingBtn.textContent = "You may do another cycle";
          }
        }
        breathLabel.textContent = breathPhases[phaseIndex].label;
        breathCount.textContent = remaining;
      }, 1000);
    }

    continueBtn.addEventListener("click", () => {
      if (!breathCycleCompleted) return;
      showScreen("topics");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    skipBreathingBtn.addEventListener("click", () => {
      breathCycleCompleted = false;
      continueBtn.disabled = true;
      skipBreathingBtn.textContent = "One more calming cycle";
    });

    function renderTopics() {
      topicsGrid.innerHTML = "";
      topicsData.forEach(topic => {
        const card = document.createElement("button");
        card.className = `topic-card glass-soft p-5 text-left ${topic.color}`;
        card.innerHTML = `
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <div class="text-2xl mb-3">${topic.icon}</div>
              <h3 class="text-xl font-semibold text-slate-800 break-words">${topic.title}</h3>
              <p class="text-slate-600 mt-2 text-sm sm:text-base">5 B2 monologue tasks to practise with confidence.</p>
            </div>
            <div class="chip bg-white/70 text-slate-600 shrink-0">5 prompts</div>
          </div>
        `;
        card.addEventListener("click", () => {
          selectedTopic = topic;
          renderPrompts(topic);
          showScreen("prompts");
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        topicsGrid.appendChild(card);
      });
    }

    function renderPrompts(topic) {
      promptsTitle.textContent = topic.title;
      promptsSubtitle.textContent = "Choose one task. You can come back later and try another version.";
      promptsGrid.innerHTML = "";
      topic.prompts.forEach((prompt, i) => {
        const card = document.createElement("button");
        card.className = "prompt-card glass-soft p-5 text-left";
        card.innerHTML = `
          <div class="flex items-start justify-between gap-3 mb-3">
            <div class="chip bg-white/70 text-slate-600">Task ${i + 1}</div>
          </div>
          <p class="text-slate-700 leading-relaxed text-sm sm:text-base">${prompt}</p>
        `;
        card.addEventListener("click", () => {
          selectedPrompt = prompt;
          loadPractice();
          showScreen("practice");
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        promptsGrid.appendChild(card);
      });
    }

    function loadPractice() {
      practiceTopic.textContent = selectedTopic.title;
      practiceTask.textContent = selectedPrompt;
      transcriptText = "";
      finalTranscriptAccumulated = "";
      transcriptEl.textContent = "";
      speechStatus.textContent = speechSupported ? "Ready to transcribe" : "Speech recognition unavailable";
      panicBox.classList.add("hide");
      seconds = 0;
      updateTimer();
      startBtn.disabled = false;
      stopBtn.disabled = true;
      panicBtn.disabled = true;
    }

    function showScreen(name) {
      Object.values(screens).forEach(screen => screen.classList.add("hide"));
      screens[name].classList.remove("hide");
    }
    function goHome() { showScreen("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }
    function backToTopics() { showScreen("topics"); window.scrollTo({ top: 0, behavior: "smooth" }); }
    function backToPrompts() { showScreen("prompts"); window.scrollTo({ top: 0, behavior: "smooth" }); }

    function restartAll() {
      stopEverythingSilently();
      cleanAudio();
      selectedTopic = null;
      selectedPrompt = null;
      transcriptText = "";
      finalTranscriptAccumulated = "";
      transcriptEl.textContent = "";
      finalTranscriptEl.textContent = "";
      strengthsList.innerHTML = "";
      tipsList.innerHTML = "";
      showScreen("topics");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function formatTime(totalSeconds) {
      const min = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
      const sec = String(totalSeconds % 60).padStart(2, "0");
      return `${min}:${sec}`;
    }
    function updateTimer() {
      timerEl.textContent = formatTime(seconds);
      timerEl.classList.remove("timer-neutral", "timer-good", "timer-warning");
      if (seconds < 120) timerEl.classList.add("timer-neutral");
      else if (seconds < 180) timerEl.classList.add("timer-good");
      else timerEl.classList.add("timer-warning");
    }
    function startTimer() {
      clearInterval(timerInterval);
      timerInterval = setInterval(() => {
        if (!isPaused) {
          seconds++;
          updateTimer();
        }
      }, 1000);
    }
    function stopTimer() { clearInterval(timerInterval); timerInterval = null; }

    function initRecognition() {
      if (!speechSupported) return null;
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recog = new SpeechRecognition();
      recog.continuous = true;
      recog.interimResults = true;
      recog.lang = "en-US";
      recog.onstart = () => { speechStatus.textContent = "Listening gently"; };
      recog.onresult = (event) => {
        let interim = "";
        let finalChunk = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i][0].transcript;
          if (event.results[i].isFinal) finalChunk += piece + " ";
          else interim += piece;
        }
        if (finalChunk) finalTranscriptAccumulated += finalChunk;
        transcriptText = (finalTranscriptAccumulated + interim).trim();
        transcriptEl.textContent = transcriptText || "Your words will appear here as you speak...";
      };
      recog.onerror = () => { speechStatus.textContent = "Transcription paused"; };
      recog.onend = () => {
        if (!isPaused && stopBtn.disabled === false) {
          try { recog.start(); } catch (_) {}
        }
      };
      return recog;
    }

    async function initAudioRecording() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
        return false;
      }
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioChunks = [];
        mediaRecorder = new MediaRecorder(mediaStream);
        mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) audioChunks.push(e.data);
        };
        mediaRecorder.start();
        return true;
      } catch (_) {
        return false;
      }
    }

    function stopAudioRecording() {
      return new Promise((resolve) => {
        if (mediaRecorder && mediaRecorder.state !== "inactive") {
          mediaRecorder.onstop = () => {
            if (audioChunks.length) {
              audioBlob = new Blob(audioChunks, { type: "audio/webm" });
              audioUrl = URL.createObjectURL(audioBlob);
              audioPlayback.src = audioUrl;
              downloadBtn.href = audioUrl;
            }
            if (mediaStream) mediaStream.getTracks().forEach(track => track.stop());
            resolve();
          };
          mediaRecorder.stop();
        } else {
          if (mediaStream) mediaStream.getTracks().forEach(track => track.stop());
          resolve();
        }
      });
    }

    function cleanAudio() {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      audioBlob = null;
      audioUrl = null;
      audioChunks = [];
      audioPlayback.pause();
      audioPlayback.removeAttribute("src");
      audioPlayback.load();
      revealAudioBtn.classList.add("hide");
      revealAudioBtn.disabled = false;
      revealAudioBtn.textContent = "Let me listen first";
      downloadBtn.classList.add("hide");
      audioPlayback.classList.add("hide");
    }

    startBtn.addEventListener("click", async () => {
      cleanAudio();
      transcriptEl.textContent = "Your words will appear here as you speak...";
      startBtn.disabled = true;
      stopBtn.disabled = false;
      panicBtn.disabled = false;
      isPaused = false;
      startTimer();
      recognition = initRecognition();
      if (recognition) {
        try { recognition.start(); } catch (_) {}
      } else {
        speechStatus.textContent = "Speech recognition unavailable in this browser";
      }
      await initAudioRecording();
      document.getElementById("screen-practice").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    stopBtn.addEventListener("click", async () => { await finishPractice(); });
    panicBtn.addEventListener("click", () => {
      isPaused = true;
      panicBox.classList.remove("hide");
      speechStatus.textContent = "Pause mode";
      if (recognition) { try { recognition.stop(); } catch (_) {} }
      panicBox.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    resumeBtn.addEventListener("click", () => {
      isPaused = false;
      panicBox.classList.add("hide");
      if (recognition) { try { recognition.start(); } catch (_) {} }
      speechStatus.textContent = "Listening gently";
    });

    async function finishPractice() {
      stopBtn.disabled = true;
      panicBtn.disabled = true;
      startBtn.disabled = true;
      isPaused = true;
      stopTimer();
      if (recognition) { try { recognition.stop(); } catch (_) {} }
      await stopAudioRecording();
      generateFeedback();
      showScreen("feedback");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function stopEverythingSilently() {
      stopTimer();
      isPaused = true;
      if (recognition) { try { recognition.stop(); } catch (_) {} }
      if (mediaRecorder && mediaRecorder.state !== "inactive") { try { mediaRecorder.stop(); } catch (_) {} }
      if (mediaStream) mediaStream.getTracks().forEach(track => track.stop());
    }

    function analyseTranscript(text) {
      const cleaned = (text || "").replace(/\s+/g, " ").trim();
      const lower = cleaned.toLowerCase();
      const words = cleaned ? cleaned.split(" ").filter(Boolean) : [];
      const wordCount = words.length;
      const uniqueWords = new Set(words.map(w => w.toLowerCase().replace(/[^\w']/g, ""))).size;
      const sentences = cleaned.split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
      const averageSentenceLength = sentences.length ? wordCount / sentences.length : wordCount;
      const linkingWords = ["firstly","first of all","to begin with","in addition","moreover","however","on the one hand","on the other hand","therefore","as a result","for example","for instance","finally","to sum up","in conclusion","besides","what is more","although","because","while"];
      const advancedMarkers = ["which","who","that","although","whereas","unless","if","when","in order to","used to","would","could","might","should","been","being"];
      const discourseCount = linkingWords.filter(item => lower.includes(item)).length;
      const advancedCount = advancedMarkers.filter(item => lower.includes(item)).length;
      const fillers = ["um","uh","erm","like","you know"];
      let fillerCount = 0;
      fillers.forEach(f => {
        const regex = new RegExp(`\\b${f.replace(" ", "\\s+")}\\b`, "gi");
        const matches = lower.match(regex);
        fillerCount += matches ? matches.length : 0;
      });
      const timeMinutes = seconds / 60;
      const wordsPerMinute = timeMinutes > 0 ? Math.round(wordCount / timeMinutes) : 0;

      let comm = 2.8;
      if (wordCount >= 120) comm += 0.7;
      if (seconds >= 120) comm += 0.6;
      if (discourseCount >= 2) comm += 0.5;
      if (sentences.length >= 4) comm += 0.4;
      if (wordCount < 45) comm -= 0.8;
      comm = Math.max(2.2, Math.min(5, comm));

      let fluency = 1.4;
      if (wordsPerMinute >= 85 && wordsPerMinute <= 160) fluency += 0.6;
      if (fillerCount <= 3) fluency += 0.3;
      if (seconds >= 120) fluency += 0.2;
      if (wordCount < 35) fluency -= 0.5;
      fluency = Math.max(1.0, Math.min(2.5, fluency));

      let grammar = 1.2;
      if (advancedCount >= 3) grammar += 0.6;
      if (averageSentenceLength >= 10) grammar += 0.3;
      if (lower.includes("because") || lower.includes("although") || lower.includes("if")) grammar += 0.2;
      if (lower.includes("which") || lower.includes("who") || lower.includes("that")) grammar += 0.2;
      grammar = Math.max(1.0, Math.min(2.5, grammar));

      let lexis = 1.2;
      const varietyRatio = wordCount ? uniqueWords / wordCount : 0;
      if (uniqueWords >= 60) lexis += 0.5;
      if (varietyRatio >= 0.55) lexis += 0.4;
      if (discourseCount >= 3) lexis += 0.2;
      if (wordCount < 40) lexis -= 0.3;
      lexis = Math.max(1.0, Math.min(2.5, lexis));

      return { cleaned, wordCount, uniqueWords, sentencesCount: sentences.length, averageSentenceLength, discourseCount, advancedCount, fillerCount, wordsPerMinute, scores: { comm, fluency, grammar, lexis } };
    }

    function buildStrengths(a) {
      const strengths = [];
      if (seconds >= 120) strengths.push("You reached the expected B2 speaking length, which supports fuller task development.");
      else strengths.push("You managed to express your ideas clearly, even in a shorter speaking turn.");
      if (a.discourseCount >= 2) strengths.push("You used linking language to organise your ideas and guide the listener.");
      else strengths.push("Your message stayed understandable and easy to follow.");
      if (a.advancedCount >= 3) strengths.push("You included signs of more complex grammar, which is very valuable at B2.");
      else if (a.uniqueWords >= 50) strengths.push("You showed a good range of vocabulary to talk about the topic.");
      else strengths.push("You stayed on topic and completed the communicative aim of the task.");
      while (strengths.length < 3) strengths.push("You kept going and communicated your meaning, which is a real strength in speaking.");
      return strengths.slice(0, 3);
    }

    function buildTips(a) {
      const tips = [];
      if (seconds < 120) tips.push("Try to extend your answer beyond two minutes by adding one more reason and a concrete example.");
      else tips.push("To sound even more developed, add a short counterargument before your conclusion.");
      if (a.advancedCount < 3) tips.push("Try to include one relative clause or a passive form, for example: “a problem which affects many people” or “it should be regulated”.");
      else tips.push("You can now refine accuracy by checking verb forms and article use in longer sentences.");
      if (a.discourseCount < 3) tips.push("Use more linking expressions such as “however”, “what is more”, “for instance” and “to sum up” to improve cohesion.");
      else if (a.uniqueWords < 55) tips.push("Aim for a wider lexical range by avoiding repetition and replacing basic words with more precise ones.");
      else tips.push("Focus on natural intonation and sentence stress to make your delivery sound more confident and fluent.");
      return tips.slice(0, 3);
    }

    function setScoreBar(id, textId, value, max) {
      const pct = Math.round((value / max) * 100);
      document.getElementById(id).style.width = pct + "%";
      document.getElementById(textId).textContent = `${value.toFixed(1)} / ${max}`;
    }

    function generateFeedback() {
      const analysis = analyseTranscript(transcriptText);
      fbTopic.textContent = selectedTopic.title;
      fbTime.textContent = formatTime(seconds);
      finalTranscriptEl.textContent = analysis.cleaned || "No transcript available for this attempt.";
      setScoreBar("scoreComm", "scoreCommText", analysis.scores.comm, 5);
      setScoreBar("scoreFluency", "scoreFluencyText", analysis.scores.fluency, 2.5);
      setScoreBar("scoreGrammar", "scoreGrammarText", analysis.scores.grammar, 2.5);
      setScoreBar("scoreLexis", "scoreLexisText", analysis.scores.lexis, 2.5);
      strengthsList.innerHTML = buildStrengths(analysis).map(item => `<li class="flex gap-3"><span>✨</span><span>${item}</span></li>`).join("");
      tipsList.innerHTML = buildTips(analysis).map(item => `<li class="flex gap-3"><span>🌱</span><span>${item}</span></li>`).join("");
      if (audioUrl) revealAudioBtn.classList.remove("hide");
      else revealAudioBtn.classList.add("hide");
    }

    revealAudioBtn.addEventListener("click", () => {
      audioPlayback.classList.remove("hide");
      downloadBtn.classList.remove("hide");
      revealAudioBtn.textContent = "You can now save it if you like";
      revealAudioBtn.disabled = true;
    });

    renderTopics();
    startBreathingLoop();
