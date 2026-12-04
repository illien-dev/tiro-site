<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>VoiceType — Voice to Text for macOS</title>
    <meta name="description" content="Press Command twice. Speak. Paste perfect text. Local-first dictation for macOS — terminal, code, email, docs, anywhere you type. Optional cloud polish for Pro users.">
    <meta name="keywords" content="voice to text mac, dictation app macOS, speech to text terminal, whisper local, mac voice typing, AI dictation">
    <meta name="robots" content="index, follow">
    <meta name="theme-color" content="#0B0B0E">
    <link rel="canonical" href="https://voicetype.dev/">
    <meta property="og:title" content="VoiceType — Voice to Text for macOS">
    <meta property="og:description" content="Press Command twice. Speak. Paste perfect text. Local-first dictation for macOS.">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="VoiceType">
    <meta property="og:url" content="https://voicetype.dev/">
    <meta property="og:image" content="https://voicetype.dev/og.png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="VoiceType — Voice to Text for macOS">
    <meta name="twitter:description" content="Press Command twice. Speak. Paste perfect text.">
    <meta name="twitter:image" content="https://voicetype.dev/og.png">
    <script type="application/ld+json">{"@context":"https://schema.org","@type":"SoftwareApplication","name":"VoiceType","applicationCategory":"ProductivityApplication","operatingSystem":"macOS 13.3+","description":"Local-first voice-to-text for macOS. Press Command twice and dictate anywhere you type.","offers":{"@type":"Offer","price":"5","priceCurrency":"USD","availability":"https://schema.org/InStock","url":"https://voicetype.dev/pricing"}}</script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="/assets/styles.css">
    <link rel="icon" href="/favicon.ico" sizes="32x32">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">
</head>
<body>
    <div class="tick" aria-hidden="true">
        <div class="tick-inner">
            <span>v1.0.20 stable</span>
            <span>macOS 13.3+</span>
            <span>Apple silicon optimized</span>
            <span>Audio never leaves your Mac</span>
        </div>
    </div>

    <header class="site-header" id="hdr">
        <div class="wrap site-nav">
            <a href="/" class="brand" aria-label="VoiceType home">
                <span class="brand-mark" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                        <rect x="9" y="3" width="6" height="10" rx="3" fill="currentColor"/>
                        <path d="M5 11v1a7 7 0 0 0 14 0v-1" stroke="currentColor" stroke-width="2"/>
                        <path d="M12 18v3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </span>
                VoiceType
            </a>
            <nav class="nav-links" id="primary-nav" aria-label="Primary">
                <a href="/pricing">Pricing</a>
                <a href="/faq">FAQ</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
                <a href="/security">Security</a>
                <a href="/privacy">Privacy</a>
            </nav>
            <a href="/VoiceType.dmg" class="nav-cta">
                Download
                <svg viewBox="0 0 24 24" fill="none"><path d="M12 3v14m-5-5l5 5 5-5M4 21h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </a>
            <button type="button" class="nav-toggle" aria-label="Menu" id="navToggle" aria-expanded="false" aria-controls="primary-nav">
                <span class="bars"><span></span><span></span><span></span></span>
            </button>
        </div>
    </header>

    <main>
        <section class="hero">
            <div class="wrap">
                <div class="hero-tag" data-reveal style="--d:0ms;">
                    <span class="pill accent">Direct distribution · live</span>
                    <span class="meta">Local-first · independent</span>
                </div>
                <h1 class="h-display" data-reveal style="--d:80ms;">
                    Press <em>⌘ ⌘</em>.<br>
                    Speak. Paste<br>
                    perfect text.
                </h1>
                <p class="lede-serif mt-6" data-reveal style="--d:200ms;">Voice typing for macOS that listens locally, polishes on-device, and inserts at your cursor in any app. Built for terminals, IDEs, email, docs — anywhere you type.</p>
                <div class="hero-cta" data-reveal style="--d:280ms;">
                    <a href="/VoiceType.dmg" class="btn btn-primary btn-lg">
                        Download for macOS
                        <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-7-7l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                    </a>
                    <a href="/pricing" class="btn btn-ghost btn-lg">See pricing</a>
                </div>
                <div class="hero-mini" data-reveal style="--d:360ms;">
                    <span>15 free min/day</span>
                    <span>14-day money-back</span>
                    <span>Cancel any time</span>
                    <span>App Store: 7 / 14-day trial</span>
                </div>

                <div class="dictation" aria-hidden="true" data-reveal style="--d:480ms;">
                    <div class="dictation-src">
                        <span class="mic"></span>
                        <span class="eq"><i style="--h:14px"></i><i style="--h:28px"></i><i style="--h:40px"></i><i style="--h:20px"></i><i style="--h:32px"></i><i style="--h:16px"></i></span>
                    </div>
                    <div class="dictation-out"><span class="line" id="dictationLine"></span><span class="caret"></span></div>
                    <div class="dictation-badge">on-device</div>
                </div>
            </div>
        </section>

        <section id="how-to-use">
            <div class="wrap">
                <div class="sec-head">
                    <div><span class="eyebrow"><span class="num">01</span>How it works</span></div>
                    <h2 class="h-1">Three keystrokes between<br>thought and text.</h2>
                </div>
                <div class="f-grid">
                    <article>
                        <span class="f-num">Step 01</span>
                        <h3 class="h-3">Tap <code>⌘</code> twice</h3>
                        <p class="mt-4">A small recorder appears at your cursor. No window stealing focus, no menu bar dance. Just a quiet indicator that the mic is hot.</p>
                    </article>
                    <article>
                        <span class="f-num">Step 02</span>
                        <h3 class="h-3">Speak naturally</h3>
                        <p class="mt-4">Whisper turbo runs entirely on your Mac. Background noise, accents, technical jargon, code identifiers — handled. Latency lives below human reaction time.</p>
                    </article>
                    <article>
                        <span class="f-num">Step 03</span>
                        <h3 class="h-3">Tap <code>⌘</code> twice again</h3>
                        <p class="mt-4">Your dictation lands at the cursor — fully punctuated, capitalized, and (if Pro) polished by a local LLM. Then it's gone. Nothing to clean up.</p>
                    </article>
                </div>
            </div>
        </section>

        <section id="features" style="background: var(--ink-1); border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule);">
            <div class="wrap">
                <div class="sec-head">
                    <div><span class="eyebrow"><span class="num">02</span>What makes it different</span></div>
                    <h2 class="h-1">A dictation app for<br>people who live in the terminal.</h2>
                </div>
                <div class="f-grid">
                    <article>
                        <div class="f-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="14" stroke="currentColor" stroke-width="2"/><path d="M7 9l3 3-3 3M13 15h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
                        <h3 class="h-4">Anywhere you type</h3>
                        <p>iTerm, Warp, Xcode, VS Code, Slack, Mail, Notion, Figma comments, password fields, Spotlight. Insertion uses Accessibility, not pasteboard hacks.</p>
                    </article>
                    <article>
                        <div class="f-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 3v18M3 12h18" stroke="currentColor" stroke-width="2"/></svg></div>
                        <h3 class="h-4">Audio never leaves your Mac</h3>
                        <p>WhisperKit and a local Qwen 3.5 4B do the work. Cloud Polish (Pro, opt-in) sends post-transcription text only. We design for not having access.</p>
                    </article>
                    <article>
                        <div class="f-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h10M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
                        <h3 class="h-4">Context-aware polish</h3>
                        <p>The app reads which app is frontmost. In Terminal it preserves command names. In Mail it warms the tone. In Xcode it keeps camelCase. In Slack it relaxes.</p>
                    </article>
                    <article>
                        <div class="f-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M12 2v4M12 18v4M4 12h4M16 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
                        <h3 class="h-4">Genius mode</h3>
                        <p>Dictate the gist. Get the polished version. Math is resolved (<code>10 × 2</code> → <code>20</code>), filler is dropped, prose is restructured for clarity. Optional, transparent, instant.</p>
                    </article>
                    <article>
                        <div class="f-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M3 12c4-8 14-8 18 0M3 12c4 8 14 8 18 0" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/></svg></div>
                        <h3 class="h-4">Six polish styles</h3>
                        <p>Clean. Professional. Casual. Concise. Email. Bullet points. Genius. Switchable mid-flight via the menu bar — no preference panel acrobatics.</p>
                    </article>
                    <article>
                        <div class="f-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><rect x="4" y="6" width="16" height="14" stroke="currentColor" stroke-width="2"/><path d="M8 2v4M16 2v4M4 11h16" stroke="currentColor" stroke-width="2"/></svg></div>
                        <h3 class="h-4">No telemetry, by default</h3>
                        <p>Funnel events are off until you opt in. Nothing about your dictation content is ever sent. Default outbound calls are model downloads from Hugging Face.</p>
                    </article>
                </div>
            </div>
        </section>

        <section id="pricing">
            <div class="wrap">
                <div class="sec-head">
                    <div><span class="eyebrow"><span class="num">03</span>Pricing</span></div>
                    <h2 class="h-1">Free to try. Pay when<br>you actually depend on it.</h2>
                </div>
                <div class="price-grid price-grid-2">
                    <div class="price-cell">
                        <span class="meta">Direct · Stripe</span>
                        <h3 class="price-name">Monthly</h3>
                        <div class="price-amt"><span class="num">$5</span><span class="per">/ month</span></div>
                        <ul class="price-feats">
                            <li>Unlimited dictation</li>
                            <li>All polish styles incl. Genius</li>
                            <li>Cloud Polish (GPT-4o)</li>
                            <li>Up to 2 devices</li>
                            <li>Sparkle auto-updates</li>
                        </ul>
                        <a href="https://buy.stripe.com/6oUaEX2cAbRl8Po18m5ZC05" class="btn btn-ghost price-cta">Get monthly</a>
                        <p class="price-foot">14-day money-back</p>
                    </div>
                    <div class="price-cell featured">
                        <span class="meta" style="color: var(--accent);">Best value · save 40%</span>
                        <h3 class="price-name">Yearly</h3>
                        <div class="price-amt"><span class="num">$36</span><span class="per">/ year</span></div>
                        <ul class="price-feats">
                            <li>Everything in Monthly</li>
                            <li>$3/mo billed annually</li>
                            <li>Five months free vs. monthly</li>
                            <li>Priority support</li>
                            <li>14-day money-back</li>
                        </ul>
                        <a href="https://buy.stripe.com/9B69ATdVidZt6Hg4ky5ZC06" class="btn btn-primary price-cta">Get yearly</a>
                        <p class="price-foot">Most popular</p>
                    </div>
                </div>
                <p class="meta mt-8" style="text-align: center;">App Store: 7-day free trial monthly · 14-day annual · same plans, Apple billing — <a href="/pricing" class="link">see full comparison</a></p>
            </div>
        </section>

        <section style="background: var(--ink-1); border-top: 1px solid var(--rule);">
            <div class="wrap">
                <div class="sec-head">
                    <div><span class="eyebrow"><span class="num">04</span>Privacy posture</span></div>
                    <h2 class="h-1">Designed so we can't<br>see your work.</h2>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1px; background: var(--rule); border: 1px solid var(--rule);">
                    <article style="background: var(--ink-1); padding: 32px 28px;">
                        <span class="meta text-accent">Audio</span>
                        <p class="h-4 mt-4">Local-only by design</p>
                        <p class="muted mt-4" style="font-size: 14.5px;">Captured to a temp file, transcribed by WhisperKit, deleted. Never leaves the device. We don't have an audio endpoint to receive it.</p>
                    </article>
                    <article style="background: var(--ink-1); padding: 32px 28px;">
                        <span class="meta text-accent">Voice biometrics</span>
                        <p class="h-4 mt-4">Not collected, ever</p>
                        <p class="muted mt-4" style="font-size: 14.5px;">Explicit non-collection clause covering BIPA (Illinois), CUBI (Texas), MyHealthMyData (WA), POST (NYC), CCPA-CPRA SPI.</p>
                    </article>
                    <article style="background: var(--ink-1); padding: 32px 28px;">
                        <span class="meta text-accent">Telemetry</span>
                        <p class="h-4 mt-4">Off by default</p>
                        <p class="muted mt-4" style="font-size: 14.5px;">Opt-in funnel events (event names + plan/channel only). Never transcript content. Disable any time in preferences.</p>
                    </article>
                    <article style="background: var(--ink-1); padding: 32px 28px;">
                        <span class="meta text-accent">Cloud polish</span>
                        <p class="h-4 mt-4">Text only · Pro · opt-in</p>
                        <p class="muted mt-4" style="font-size: 14.5px;">Sends post-transcription text (no audio) to our authenticated proxy → OpenAI for the polish step you requested. Switch off any time.</p>
                    </article>
                </div>
                <div class="mt-8" style="text-align: center;"><a href="/security" class="btn btn-ghost">Read the security architecture →</a></div>
            </div>
        </section>

        <section>
            <div class="wrap">
                <div class="sec-head">
                    <div><span class="eyebrow"><span class="num">05</span>Common questions</span></div>
                    <h2 class="h-1">Yes, it works in your editor.<br>And in Spotlight. And in vim.</h2>
                </div>
                <dl style="border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule);">
                    <div style="display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 32px; padding: 28px 0; border-bottom: 1px dashed var(--rule);">
                        <dt class="h-3" style="color: var(--bone-0);">Does my voice ever get uploaded?</dt>
                        <dd class="muted" style="line-height: 1.65;">No. WhisperKit (or, as a fallback, Apple Speech with <code>requiresOnDeviceRecognition=true</code>) transcribes locally. The temp audio file is deleted after each dictation. We don't operate a voice-receiving endpoint.</dd>
                    </div>
                    <div style="display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 32px; padding: 28px 0; border-bottom: 1px dashed var(--rule);">
                        <dt class="h-3" style="color: var(--bone-0);">What about cloud polish?</dt>
                        <dd class="muted" style="line-height: 1.65;">Off by default. When you turn it on (Pro), only the post-transcription text is sent to our proxy and forwarded to OpenAI for grammar polish. Disable in settings any time.</dd>
                    </div>
                    <div style="display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 32px; padding: 28px 0; border-bottom: 1px dashed var(--rule);">
                        <dt class="h-3" style="color: var(--bone-0);">App Store or direct?</dt>
                        <dd class="muted" style="line-height: 1.65;">Both. App Store gets you Apple's payment method, automatic 7-/14-day free trial, and Apple's privacy report. Direct (Stripe) gets you the same app, our 14-day money-back, and recovery-key device transfer.</dd>
                    </div>
                    <div style="display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 32px; padding: 28px 0;">
                        <dt class="h-3" style="color: var(--bone-0);">macOS version?</dt>
                        <dd class="muted" style="line-height: 1.65;">macOS 13.3 (Ventura) and later. Apple Silicon recommended for fastest local transcription. Intel Macs work but inference is slower.</dd>
                    </div>
                </dl>
                <div class="mt-8" style="text-align: center;"><a href="/faq" class="btn btn-ghost">All questions →</a></div>
            </div>
        </section>

        <section style="border-top: 1px solid var(--rule); padding: clamp(80px, 14vw, 200px) 0;">
            <div class="wrap text-center">
                <span class="eyebrow no-rule" style="justify-content: center;"><span class="num">→</span>Stop typing</span>
                <h2 class="h-display mt-6" style="font-size: clamp(48px, 9vw, 144px);">
                    Speak it.<br><em>Type it perfect.</em>
                </h2>
                <div class="hero-cta" style="justify-content: center; margin-top: 48px;">
                    <a href="/VoiceType.dmg" class="btn btn-primary btn-lg">Download for macOS</a>
                    <a href="/pricing" class="btn btn-ghost btn-lg">See pricing</a>
                </div>
                <p class="meta mt-8" style="color: var(--bone-3);">v1.0.20 · 12.8 MB · macOS 13.3+ · notarized · signed</p>
            </div>
        </section>
    </main>

    <footer class="site-footer">
        <div class="wrap">
            <div class="foot-grid">
                <div class="foot-brand">
                    <p>Voice typing for macOS. Press <code>⌘ ⌘</code>. Speak. Paste perfect text — anywhere you type.</p>
                </div>
                <div class="foot-col">
                    <h5>Product</h5>
                    <ul><li><a href="/">Overview</a></li><li><a href="/pricing">Pricing</a></li><li><a href="/faq">FAQ</a></li><li><a href="/about">About</a></li></ul>
                </div>
                <div class="foot-col">
                    <h5>Trust</h5>
                    <ul><li><a href="/security">Security</a></li><li><a href="/privacy">Privacy</a></li><li><a href="/terms">Terms</a></li><li><a href="/refund">Refunds</a></li><li><a href="/sub-processors">Sub-processors</a></li><li><a href="/legal">Legal (combined)</a></li><li><a href="/acknowledgements">Acknowledgements</a></li></ul>
                </div>
                <div class="foot-col">
                    <h5><a href="/contact">Contact</a></h5>
                    <ul><li><a href="/contact#support">Support</a></li><li><a href="/contact#legal">Legal</a></li><li><a href="/contact#privacy">Privacy</a></li><li><a href="/contact#security">Security</a></li><li><a href="https://billing.stripe.com/p/login/6oUaEXbNa7B54z87wK5ZC00" target="_blank" rel="noopener">Manage subscription</a></li></ul>
                </div>
            </div>
            <div class="foot-bottom">
                <span>© 2026 TechBantu, IT Solutions, LLC</span>
                <span>Made for terminal-first work</span>
            </div>
        </div>
    </footer>

    <script>
        (function(){
            const h = document.getElementById('hdr');
            const t = document.getElementById('navToggle');
            if (h && t) {
                t.addEventListener('click', () => {
                    const open = h.classList.toggle('is-open');
                    t.setAttribute('aria-expanded', String(open));
                });
            }
            const path = location.pathname.replace(/\/$/, '') || '/';
            document.querySelectorAll('.nav-links a').forEach(a => {
                if (a.getAttribute('href') === path) a.setAttribute('aria-current', 'page');
            });
        })();
    </script>
    <!-- Vercel Web Analytics (privacy-friendly page views; same-origin, CSP-safe) -->
    <script>
      window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    </script>
    <script>
      /* hero: live-dictation visual — types a raw phrase, then strikes fillers and
         snaps to clean, cased, punctuated text ("speak messy, paste polished"). */
      (function(){
        var line = document.getElementById('dictationLine');
        if (!line) return;
        var caret = line.parentNode.querySelector('.caret');
        var reduce = false;
        try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e){}
        var phrases = [
          { raw:[["um",1],["run"],["the"],["tests"],["and"],["uh",1],["fix"],["whatever"],["breaks"]], clean:"Run the tests and fix whatever breaks." },
          { raw:[["so",1],["refactor"],["this"],["function"],["to"],["use"],["async"],["and"],["uh",1],["await"]], clean:"Refactor this function to use async and await." },
          { raw:[["okay",1],["commit"],["this"],["and"],["um",1],["open"],["a"],["pull"],["request"]], clean:"Commit this and open a pull request." }
        ];
        if (reduce) { line.className = 'line polished'; line.textContent = phrases[0].clean; if (caret) caret.style.display = 'none'; return; }
        var pi = 0, T = [];
        function wait(fn, ms){ T.push(setTimeout(fn, ms)); }
        function run(){
          T.forEach(clearTimeout); T = [];
          var p = phrases[pi];
          line.style.opacity = ''; line.className = 'line'; line.innerHTML = '';
          var i = 0;
          (function typeNext(){
            if (i < p.raw.length){
              var w = p.raw[i];
              var sp = document.createElement('span');
              sp.className = 'w' + (w[1] ? ' filler' : '');
              sp.textContent = (i ? ' ' : '') + w[0];
              line.appendChild(sp);
              i++; wait(typeNext, 100 + Math.random()*70);
            } else { wait(polish, 720); }
          })();
          function polish(){
            line.classList.add('polishing');
            wait(function(){
              line.className = 'line polished';
              line.textContent = p.clean;
              wait(next, 2000);
            }, 640);
          }
          function next(){
            line.style.opacity = '0';
            wait(function(){ pi = (pi + 1) % phrases.length; run(); }, 380);
          }
        }
        wait(run, 900);
      })();
    </script>
    <script defer src="/vt-relay/script.js" data-endpoint="/vt-relay"></script>
    <script defer src="/assets/dl.js"></script>
</body>
</html>
