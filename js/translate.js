/**
 * EnglishPal PWA - Translation Module (Mobile)
 * Chinese speech recognition / text input → English translation → TTS
 */

class TranslateModule {
    constructor() {
        this.recognizer = null;
        this.synthesizer = new SpeechSynthesizer();
        this.recognizedChinese = '';
        this.translatedEnglish = '';
        this.isTranslating = false;
        this.history = [];
        this.targetLang = 'en-US';
        this.inputMode = 'voice';

        this.init();
    }

    init() {
        // DOM refs (mobile IDs)
        this.btnRecord = document.getElementById('btn-t-record');
        this.btnTranslate = document.getElementById('btn-t-do');
        this.btnSpeak = document.getElementById('btn-t-speak');
        this.btnCopy = document.getElementById('btn-t-copy');
        this.statusEl = document.getElementById('t-status');
        this.chineseTextEl = document.getElementById('t-chinese-text');
        this.englishTextEl = document.getElementById('t-english-text');
        this.voiceSelect = document.getElementById('t-voice-select');
        this.historyListEl = document.getElementById('t-history-list');
        this.btnModeVoice = document.getElementById('t-mode-voice');
        this.btnModeText = document.getElementById('t-mode-text');
        this.voiceSection = document.getElementById('t-voice-section');
        this.textSection = document.getElementById('t-text-section');
        this.textInput = document.getElementById('t-text-input');
        this.btnTextGo = document.getElementById('btn-t-text-go');

        // Check speech support
        if (SpeechRecognizer.isSupported()) {
            this.recognizer = new SpeechRecognizer('zh-CN');
            this.recognizer.onResult = (result) => {
                const display = result.final || result.interim;
                this.recognizedChinese = result.final || this.recognizedChinese;
                this.chineseTextEl.textContent = display || '正在识别...';
                if (result.final) {
                    this.chineseTextEl.textContent = this.recognizedChinese;
                    this.btnTranslate.disabled = false;
                }
            };
            this.recognizer.onStatusChange = (s) => this.updateMicUI(s);
            this.recognizer.onError = (e) => {
                const msgs = { 'not-allowed': '⚠️ 请允许麦克风权限', 'no-speech': '💡 没检测到语音，再试一次' };
                this.statusEl.textContent = msgs[e] || `⚠️ ${e}`;
                this.statusEl.classList.add('active');
            };
        }

        // Events
        this.btnRecord.addEventListener('click', () => this.toggleRecording());
        this.btnTranslate.addEventListener('click', () => this.doTranslate());
        this.btnSpeak.addEventListener('click', () => this.speakEnglish());
        this.btnCopy.addEventListener('click', () => this.copyEnglish());
        this.voiceSelect.addEventListener('change', () => { this.targetLang = this.voiceSelect.value; });
        this.btnModeVoice.addEventListener('click', () => this.setMode('voice'));
        this.btnModeText.addEventListener('click', () => this.setMode('text'));
        this.btnTextGo.addEventListener('click', () => this.submitText());
        this.textInput.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') { e.preventDefault(); this.submitText(); }
        });

        // Touch ripple on mic
        this.btnRecord.addEventListener('touchstart', () => {}, { passive: true });
    }

    setMode(mode) {
        this.inputMode = mode;
        this.btnModeVoice.classList.toggle('active', mode === 'voice');
        this.btnModeText.classList.toggle('active', mode === 'text');
        this.voiceSection.style.display = mode === 'voice' ? 'block' : 'none';
        this.textSection.style.display = mode === 'text' ? 'block' : 'none';

        if (mode === 'text' && this.recognizer && this.recognizer.isListening) {
            this.recognizer.stop();
        }

        this.recognizedChinese = '';
        this.translatedEnglish = '';
        this.chineseTextEl.textContent = '等待输入...';
        this.englishTextEl.textContent = '等待翻译...';
        this.btnTranslate.disabled = true;
        this.btnSpeak.disabled = true;
        this.btnCopy.disabled = true;
        this.statusEl.textContent = '';
        this.statusEl.classList.remove('active');
        this.btnRecord.classList.remove('recording');
        if (this.textInput) this.textInput.value = '';
    }

    submitText() {
        const text = this.textInput.value.trim();
        if (!text) return;
        this.recognizedChinese = text;
        this.chineseTextEl.textContent = text;
        this.btnTranslate.disabled = false;
        this.btnTranslate.click();
    }

    toggleRecording() {
        if (!this.recognizer) {
            this.statusEl.textContent = '⚠️ 浏览器不支持语音识别';
            this.statusEl.classList.add('active');
            return;
        }
        if (this.recognizer.isListening) {
            this.recognizer.stop();
        } else {
            this.recognizedChinese = '';
            this.translatedEnglish = '';
            this.chineseTextEl.textContent = '正在聆听...';
            this.englishTextEl.textContent = '等待翻译...';
            this.btnTranslate.disabled = true;
            this.btnSpeak.disabled = true;
            this.btnCopy.disabled = true;
            this.statusEl.textContent = '';
            this.statusEl.classList.remove('active');
            this.recognizer.start();
        }
    }

    updateMicUI(status) {
        switch (status) {
            case 'listening':
                this.btnRecord.classList.add('recording');
                this.statusEl.textContent = '🎤 请说中文...';
                this.statusEl.classList.add('active');
                break;
            case 'processing':
                this.statusEl.textContent = '⏳ 识别中...';
                break;
            case 'idle':
                this.btnRecord.classList.remove('recording');
                this.statusEl.textContent = this.recognizedChinese ? '' : '';
                this.statusEl.classList.remove('active');
                if (this.recognizedChinese) {
                    this.chineseTextEl.textContent = this.recognizedChinese;
                } else {
                    this.chineseTextEl.textContent = '未识别到语音，请重试';
                }
                break;
            case 'error':
                this.btnRecord.classList.remove('recording');
                break;
        }
    }

    async doTranslate() {
        if (!this.recognizedChinese || this.isTranslating) return;
        this.isTranslating = true;
        this.btnTranslate.disabled = true;
        this.btnTranslate.textContent = '⏳ 翻译中...';
        this.englishTextEl.textContent = '正在翻译...';

        try {
            const translated = await this.translateText(this.recognizedChinese);
            this.translatedEnglish = translated;
            this.englishTextEl.textContent = translated;
            this.btnSpeak.disabled = false;
            this.btnCopy.disabled = false;
            this.addHistory(this.recognizedChinese, translated);
            setTimeout(() => this.speakEnglish(), 400);
        } catch (e) {
            this.englishTextEl.textContent = '翻译失败，请重试';
        } finally {
            this.isTranslating = false;
            this.btnTranslate.disabled = false;
            this.btnTranslate.textContent = '🔄 翻译成英文';
        }
    }

    async translateText(text) {
        const query = text.trim();
        if (!query) return 'No text to translate.';

        // MyMemory API
        try {
            const resp = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(query)}&langpair=zh|en`);
            const data = await resp.json();
            if (data.responseStatus === 200 && data.responseData.translatedText) {
                const t = data.responseData.translatedText.trim();
                if (t && t !== query) return t;
            }
        } catch (e) { console.warn('MyMemory failed:', e.message); }

        // Google fallback
        try {
            const resp = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=zh-CN&tl=en&dt=t&q=${encodeURIComponent(query)}`);
            const data = await resp.json();
            if (data && data[0]) return data[0].map(i => i[0]).join('');
        } catch (e) { console.warn('Google fallback failed:', e.message); }

        return `[翻译服务暂不可用] "${query}"`;
    }

    async speakEnglish() {
        if (!this.translatedEnglish) return;
        this.btnSpeak.disabled = true;
        this.btnSpeak.textContent = '🔊';
        await this.synthesizer.speak(this.translatedEnglish, this.targetLang);
        this.btnSpeak.disabled = false;
        this.btnSpeak.textContent = '🔊';
    }

    copyEnglish() {
        if (!this.translatedEnglish) return;
        navigator.clipboard.writeText(this.translatedEnglish).then(() => {
            this.btnCopy.textContent = '✅';
            setTimeout(() => { this.btnCopy.textContent = '📋'; }, 1500);
        }).catch(() => {
            const ta = document.createElement('textarea');
            ta.value = this.translatedEnglish;
            document.body.appendChild(ta); ta.select();
            document.execCommand('copy'); document.body.removeChild(ta);
            this.btnCopy.textContent = '✅';
            setTimeout(() => { this.btnCopy.textContent = '📋'; }, 1500);
        });
    }

    addHistory(chinese, english) {
        this.history.unshift({ chinese, english });
        if (this.history.length > 20) this.history.pop();
        this.renderHistory();
    }

    renderHistory() {
        if (!this.history.length) {
            this.historyListEl.innerHTML = '<div class="history-item" style="justify-content:center;color:var(--color-text-muted)">暂无记录</div>';
            return;
        }
        this.historyListEl.innerHTML = this.history.map((h, i) => `
            <div class="history-item">
                <div><div class="history-zh">${this.esc(h.chinese)}</div><div class="history-en">${this.esc(h.english)}</div></div>
                <button class="history-speak-btn" data-idx="${i}">🔊</button>
            </div>
        `).join('');
        this.historyListEl.querySelectorAll('.history-speak-btn').forEach(b => {
            b.addEventListener('click', (e) => {
                const i = parseInt(e.target.dataset.idx);
                if (this.history[i]) this.synthesizer.speak(this.history[i].english, this.targetLang);
            });
        });
    }

    esc(t) { const d = document.createElement('div'); d.textContent = t; return d.innerHTML; }

    destroy() {
        if (this.recognizer) this.recognizer.abort();
        this.synthesizer.stop();
    }
}
