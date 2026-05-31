/**
 * EnglishPal PWA - Conversation Module (Mobile)
 * Scenario-based English dialogue with voice + text input
 */

class ConversationModule {
    constructor() {
        this.synthesizer = new SpeechSynthesizer();
        this.recognizer = null;
        this.currentScenario = null;
        this.currentNode = null;
        this.isActive = false;
        this.init();
    }

    init() {
        // DOM refs
        this.scenarioSelect = document.getElementById('c-scenario-select');
        this.chatMessages = document.getElementById('c-chat-messages');
        this.chatBar = document.getElementById('c-chat-bar');
        this.statusEl = document.getElementById('c-status');
        this.recognizedEl = document.getElementById('c-recognized');
        this.textInput = document.getElementById('c-text-input');
        this.btnSend = document.getElementById('btn-c-send');
        this.btnSpeak = document.getElementById('btn-c-speak');
        this.btnRepeat = document.getElementById('btn-c-repeat');
        this.btnRestart = document.getElementById('btn-c-restart');

        if (!SpeechRecognizer.isSupported()) {
            this.scenarioSelect.disabled = true;
            this.chatMessages.innerHTML = '<div class="chat-empty"><div class="empty-icon">⚠️</div><p>浏览器不支持语音识别</p><p class="empty-sub">请使用 Chrome 浏览器</p></div>';
            return;
        }

        this.populateScenarios();

        this.recognizer = new SpeechRecognizer('en-US');
        this.recognizer.onResult = (r) => {
            this.recognizedEl.textContent = r.final || r.interim || 'Listening...';
        };
        this.recognizer.onStatusChange = (s) => {
            if (s === 'listening') this.btnSpeak.classList.add('recording');
            else if (s === 'idle' || s === 'error') this.btnSpeak.classList.remove('recording');
        };
        this.recognizer.onError = (e) => {
            if (e === 'not-allowed') this.statusEl.textContent = '⚠️ Please allow mic access';
            else if (e === 'no-speech') this.statusEl.textContent = '💡 No speech detected';
            this.statusEl.classList.add('active');
        };

        // Events
        this.scenarioSelect.addEventListener('change', () => this.onScenarioChange());
        this.btnSpeak.addEventListener('click', () => this.toggleSpeaking());
        this.btnRepeat.addEventListener('click', () => this.repeatLast());
        this.btnRestart.addEventListener('click', () => this.restart());
        this.btnSend.addEventListener('click', () => this.sendText());
        this.textInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') { e.preventDefault(); this.sendText(); }
        });
    }

    populateScenarios() {
        this.scenarioSelect.innerHTML = '<option value="">-- 选择对话场景 --</option>';
        if (typeof CONVERSATION_SCENARIOS !== 'undefined') {
            CONVERSATION_SCENARIOS.forEach(s => {
                const o = document.createElement('option');
                o.value = s.id; o.textContent = s.title;
                this.scenarioSelect.appendChild(o);
            });
        }
    }

    onScenarioChange() {
        const id = this.scenarioSelect.value;
        if (!id) { this.resetUI(); return; }
        if (this.recognizer && this.recognizer.isListening) this.recognizer.stop();
        this.synthesizer.stop();

        const scenario = CONVERSATION_SCENARIOS.find(s => s.id === id);
        if (!scenario) return;

        this.currentScenario = scenario;
        this.isActive = true;
        this.chatMessages.innerHTML = '';
        this.chatBar.style.display = 'flex';
        this.btnRestart.style.display = 'block';
        this.btnRepeat.style.display = 'none';
        this.textInput.value = '';

        this.addSystem(`📍 ${scenario.title}`);
        this.addSystem(`👤 对话对象：${scenario.partnerRole}`);
        setTimeout(() => this.playNode(0), 400);
    }

    async playNode(nodeId) {
        if (!this.currentScenario) return;
        const node = this.currentScenario.dialogues.find(d => d.id === nodeId);
        if (!node) return;
        this.currentNode = node;

        if (node.speaker === 'System') {
            this.addSystem(node.text);
            this.isActive = false;
            this.chatBar.style.display = 'none';
            this.btnRestart.style.display = 'block';
            return;
        }

        this.addPartner(node.speaker, node.text);
        this.statusEl.textContent = '🔊 Partner speaking...';
        this.statusEl.classList.add('active');
        this.btnSpeak.disabled = true;
        this.btnRepeat.style.display = 'none';

        await this.synthesizer.speak(node.text, 'en-US');

        this.btnSpeak.disabled = false;
        this.btnRepeat.style.display = 'inline-flex';
        this.statusEl.textContent = '🎤 轮到你回答了';
        this.statusEl.classList.add('active');
    }

    toggleSpeaking() {
        if (!this.recognizer || !this.isActive) return;
        if (this.recognizer.isListening) {
            this.recognizer.stop();
            setTimeout(() => this.processVoice(), 300);
        } else {
            this.recognizedEl.textContent = '';
            this.statusEl.textContent = '🎤 聆听中...';
            this.statusEl.classList.add('active');
            this.btnRepeat.style.display = 'none';
            this.recognizer.start();
        }
    }

    sendText() {
        if (!this.isActive) return;
        const text = this.textInput.value.trim();
        if (!text) return;
        if (this.recognizer && this.recognizer.isListening) this.recognizer.stop();
        this.textInput.value = '';
        this.processResponse(text);
    }

    processVoice() {
        const text = this.recognizedEl.textContent.trim();
        this.recognizedEl.textContent = '';
        if (!text || text === 'Listening...') {
            this.statusEl.textContent = '💡 没检测到回答，再试一次';
            this.statusEl.classList.add('active');
            return;
        }
        this.processResponse(text);
    }

    processResponse(userText) {
        this.addUser(userText);
        if (this.currentNode && this.currentNode.branches && this.currentNode.branches.length > 0) {
            const lower = userText.toLowerCase();
            let matched = null;
            for (const b of this.currentNode.branches) {
                if (b.default) continue;
                if (b.keywords.some(kw => lower.includes(kw.toLowerCase()))) { matched = b; break; }
            }
            if (!matched) matched = this.currentNode.branches.find(b => b.default);
            if (matched) {
                this.statusEl.textContent = '⏳ ...';
                this.playNode(matched.next);
                return;
            }
        }
        this.statusEl.textContent = '对话结束，点击重新开始';
        this.statusEl.classList.add('active');
    }

    repeatLast() {
        if (this.currentNode && this.currentNode.speaker !== 'System') {
            this.synthesizer.stop();
            this.synthesizer.speak(this.currentNode.text, 'en-US');
            this.statusEl.textContent = '🔊 重播中...';
            this.statusEl.classList.add('active');
            setTimeout(() => { this.statusEl.textContent = '🎤 轮到你回答了'; }, 2000);
        }
    }

    restart() {
        if (this.recognizer && this.recognizer.isListening) this.recognizer.abort();
        this.synthesizer.stop();
        this.isActive = true;
        this.chatMessages.innerHTML = '';
        this.textInput.value = '';
        this.recognizedEl.textContent = '';
        this.statusEl.textContent = '';
        this.statusEl.classList.remove('active');
        this.btnSpeak.classList.remove('recording');
        this.btnRepeat.style.display = 'none';
        this.btnSpeak.disabled = false;
        this.chatBar.style.display = 'flex';

        if (this.currentScenario) {
            this.addSystem(`📍 ${this.currentScenario.title}`);
            this.addSystem(`👤 对话对象：${this.currentScenario.partnerRole}`);
            setTimeout(() => this.playNode(0), 400);
        }
    }

    // ---- Chat rendering ----

    addPartner(speaker, text) {
        const b = document.createElement('div');
        b.className = 'chat-bubble partner';
        b.innerHTML = `<div class="bubble-speaker">${this.esc(speaker)}</div>${this.esc(text)}`;
        this.chatMessages.appendChild(b);
        this.scrollChat();
    }

    addUser(text) {
        const b = document.createElement('div');
        b.className = 'chat-bubble user';
        b.innerHTML = `<div class="bubble-speaker">YOU</div>${this.esc(text)}`;
        this.chatMessages.appendChild(b);
        this.scrollChat();
    }

    addSystem(text) {
        const m = document.createElement('div');
        m.className = 'chat-system';
        m.textContent = text;
        this.chatMessages.appendChild(m);
        this.scrollChat();
    }

    scrollChat() {
        const area = document.getElementById('c-chat-area');
        if (area) setTimeout(() => { area.scrollTop = area.scrollHeight; }, 80);
    }

    resetUI() {
        this.isActive = false;
        this.currentScenario = null;
        this.currentNode = null;
        this.chatMessages.innerHTML = '<div class="chat-empty"><div class="empty-icon">🤖</div><p>选择场景开始对话</p><p class="empty-sub">AI角色会用英语和你交流</p></div>';
        this.chatBar.style.display = 'none';
        this.btnRestart.style.display = 'none';
        this.recognizedEl.textContent = '';
        this.statusEl.textContent = '';
        this.statusEl.classList.remove('active');
        this.btnRepeat.style.display = 'none';
        this.textInput.value = '';
    }

    esc(t) { const d = document.createElement('div'); d.textContent = t; return d.innerHTML; }

    destroy() {
        if (this.recognizer) this.recognizer.abort();
        this.synthesizer.stop();
    }
}
