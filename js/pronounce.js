/**
 * EnglishPal PWA - Pronunciation Module (Mobile)
 * Listen → Record → Compare, with custom text input
 */

// Word bank (same as desktop version)
const PRONOUNCE_WORDS = [
    { text: 'Hello', phonetic: '/həˈloʊ/', tip: '注意 h 的轻声和 o 的长音', level: 'beginner' },
    { text: 'Thank you', phonetic: '/θæŋk juː/', tip: '注意 th 咬舌音，舌尖放在上下齿之间', level: 'beginner' },
    { text: 'How are you?', phonetic: '/haʊ ɑːr juː/', tip: '连读：How are 连起来像 "Howar"', level: 'beginner' },
    { text: 'Good morning', phonetic: '/ɡʊd ˈmɔːrnɪŋ/', tip: 'good 中的 d 几乎不发音，morning 的 r 要卷舌', level: 'beginner' },
    { text: 'Nice to meet you', phonetic: '/naɪs tə miːt juː/', tip: 'to 弱读为 /tə/，meet you 连读像 "mee-chu"', level: 'beginner' },
    { text: 'Excuse me', phonetic: '/ɪkˈskjuːz miː/', tip: '重音在第二音节 scuse 上', level: 'beginner' },
    { text: 'I am sorry', phonetic: '/aɪ æm ˈsɑːri/', tip: 'sorry 美式发音是 "sah-ree"', level: 'beginner' },
    { text: 'What is your name?', phonetic: '/wʌt ɪz jɔːr neɪm/', tip: '降调结尾，what is 可缩写为 what\'s', level: 'beginner' },
    { text: 'Where are you from?', phonetic: '/weər ɑːr juː frʌm/', tip: 'where are 连读像 "wherer"', level: 'beginner' },
    { text: 'I am from China', phonetic: '/aɪ æm frʌm ˈtʃaɪnə/', tip: 'China 的 i 发 /aɪ/，和 Chinese 的 i 不同', level: 'beginner' },
    { text: 'ship — sheep', phonetic: '/ʃɪp/ vs /ʃiːp/', tip: '短音 /ɪ/ vs 长音 /iː/，嘴唇紧张度不同', level: 'beginner' },
    { text: 'bed — bad', phonetic: '/bed/ vs /bæd/', tip: '/e/ 嘴巴小 vs /æ/ 嘴巴大', level: 'beginner' },
    { text: 'three — tree', phonetic: '/θriː/ vs /triː/', tip: 'th 咬舌音 vs tr 不咬舌', level: 'beginner' },
    { text: 'think — sink', phonetic: '/θɪŋk/ vs /sɪŋk/', tip: 'th 咬舌 /θ/ vs s /s/，舌尖位置完全不同', level: 'beginner' },
    { text: 'Could you repeat that, please?', phonetic: '/kʊd juː rɪˈpiːt ðæt pliːz/', tip: 'could you 连读像 "couldju"', level: 'intermediate' },
    { text: 'I would like a cup of coffee', phonetic: '/aɪ wʊd laɪk ə kʌp əv ˈkɔːfi/', tip: 'cup of 连读像 "cuppa"', level: 'intermediate' },
    { text: 'What time is it?', phonetic: '/wʌt taɪm ɪz ɪt/', tip: 'what time 两个 t 相遇，只发一个长的 t', level: 'intermediate' },
    { text: 'How much does this cost?', phonetic: '/haʊ mʌtʃ dʌz ðɪs kɔːst/', tip: '降调，much 的 ch 发 /tʃ/', level: 'intermediate' },
    { text: 'Can I have the bill, please?', phonetic: '/kæn aɪ hæv ðə bɪl pliːz/', tip: 'can I 连读像 "canai"', level: 'intermediate' },
    { text: 'I am looking for the train station', phonetic: '/aɪ æm ˈlʊkɪŋ fɔːr ðə treɪn ˈsteɪʃən/', tip: 'looking for 的 for 弱读为 /fər/', level: 'intermediate' },
    { text: 'It was nice talking to you', phonetic: '/ɪt wʌz naɪs ˈtɔːkɪŋ tə juː/', tip: 'was 弱读，talking to 的 to 发 /tə/', level: 'intermediate' },
    { text: 'I had a wonderful time', phonetic: '/aɪ hæd ə ˈwʌndərfəl taɪm/', tip: 'had a 连读，wonderful 重音在第一音节', level: 'intermediate' },
    { text: 'She sells seashells by the seashore', phonetic: '/ʃiː selz ˈsiːʃelz baɪ ðə ˈsiːʃɔːr/', tip: '经典绕口令，练习 sh 和 s 的切换', level: 'advanced' },
    { text: 'Peter Piper picked a peck of pickled peppers', phonetic: '/ˈpiːtər ˈpaɪpər pɪkt ə pek əv ˈpɪkəld ˈpepərz/', tip: '练习 p 爆破音', level: 'advanced' },
    { text: 'The thirty-three thieves thought that they thrilled the throne throughout Thursday', phonetic: '/ðə ˈθɜːrti θriː θiːvz θɔːt ðæt ðeɪ θrɪld ðə θroʊn θruːˈaʊt ˈθɜːrzdeɪ/', tip: '密集的 th 音，区分清浊', level: 'advanced' },
    { text: 'I would rather be a superb father than have a perfect plan', phonetic: '/aɪ wʊd ˈræðər biː ə suːˈpɜːrb ˈfɑːðər ðæn hæv ə ˈpɜːrfɪkt plæn/', tip: 'rather 和 father 中的 th /ð/ 咬舌浊音', level: 'advanced' },
    { text: 'The great Greek grape growers grow great Greek grapes', phonetic: '/ðə ɡreɪt ɡriːk ɡreɪp ˈɡroʊərz ɡroʊ ɡreɪt ɡriːk ɡreɪps/', tip: '练习 gr 辅音群和长短元音对比', level: 'advanced' }
];

class PronounceModule {
    constructor() {
        this.synthesizer = new SpeechSynthesizer();
        this.recorder = new AudioRecorder();
        this.currentWord = null;
        this.currentLevel = 'all';
        this.completedWords = new Set();
        this.init();
    }

    init() {
        // DOM refs
        this.wordListEl = document.getElementById('p-word-list');
        this.currentWordEl = document.getElementById('p-current-word');
        this.wordInfoEl = document.getElementById('p-word-info');
        this.phoneticEl = document.getElementById('p-phonetic');
        this.tipEl = document.getElementById('p-tip');
        this.sheetEl = document.getElementById('p-practice-sheet');
        this.statusEl = document.getElementById('p-status');
        this.btnModel = document.getElementById('btn-p-model');
        this.btnRecord = document.getElementById('btn-p-record');
        this.btnPlayback = document.getElementById('btn-p-playback');
        this.customInput = document.getElementById('p-custom-input');
        this.btnCustomGo = document.getElementById('btn-p-custom-go');

        // Level filters
        document.querySelectorAll('#panel-pronounce .pill-btn').forEach(b => {
            b.addEventListener('click', () => {
                document.querySelectorAll('#panel-pronounce .pill-btn').forEach(x => x.classList.remove('active'));
                b.classList.add('active');
                this.currentLevel = b.dataset.level;
                this.renderWordList();
            });
        });

        // Controls
        this.btnModel.addEventListener('click', () => this.playModel());
        this.btnRecord.addEventListener('click', () => this.toggleRecording());
        this.btnPlayback.addEventListener('click', () => this.playMyVoice());
        this.btnCustomGo.addEventListener('click', () => this.startCustom());
        this.customInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') { e.preventDefault(); this.startCustom(); }
        });

        this.recorder.onStatusChange = (s) => this.updateRecUI(s);
        this.renderWordList();
    }

    renderWordList() {
        const filtered = this.currentLevel === 'all' ? PRONOUNCE_WORDS : PRONOUNCE_WORDS.filter(w => w.level === this.currentLevel);
        this.wordListEl.innerHTML = filtered.map(w => {
            const sel = this.currentWord && this.currentWord.text === w.text;
            const done = this.completedWords.has(w.text);
            return `<div class="word-item-mobile ${sel?'selected':''} ${done?'done':''}" data-txt="${this.escAttr(w.text)}">
                <span class="word-text">${this.esc(w.text)}</span>
                <span class="word-badge">${this.levelLabel(w.level)}</span>
            </div>`;
        }).join('');

        this.wordListEl.querySelectorAll('.word-item-mobile').forEach(item => {
            item.addEventListener('click', () => this.selectWord(item.dataset.txt));
        });
    }

    selectWord(text) {
        const word = PRONOUNCE_WORDS.find(w => w.text === text);
        if (!word) return;
        this.setCurrent(word);
    }

    setCurrent(word) {
        this.currentWord = word;
        this.recorder.reset();
        this.btnPlayback.disabled = true;
        this.sheetEl.style.display = 'block';

        this.currentWordEl.innerHTML = `<span style="font-size:1.3rem;font-weight:600;color:var(--color-accent-light)">${this.esc(word.text)}</span>`;
        this.wordInfoEl.style.display = 'block';
        this.phoneticEl.textContent = `🔤 ${word.phonetic}`;
        this.tipEl.textContent = `💡 ${word.tip}`;
        this.statusEl.textContent = '';

        this.renderWordList();
        setTimeout(() => this.playModel(), 300);
    }

    startCustom() {
        const text = this.customInput.value.trim();
        if (!text) return;

        const customWord = { text, phonetic: '✏️ 自定义', tip: '你自定义的内容，注意模仿语调', level: 'custom' };
        this.setCurrent(customWord);
        this.customInput.value = '';
    }

    async playModel() {
        if (!this.currentWord) return;
        this.btnModel.disabled = true;
        this.btnModel.textContent = '🔊 播放中';
        this.statusEl.textContent = '🔊 听标准发音...';
        this.statusEl.classList.add('active');

        await this.synthesizer.speak(this.currentWord.text, 'en-US');
        this.btnModel.disabled = false;
        this.btnModel.textContent = '🔊 示范';
        this.statusEl.textContent = '✅ 听完后点击 🎤 跟读';
        setTimeout(() => this.statusEl.classList.remove('active'), 2000);
    }

    toggleRecording() {
        if (this.recorder.isRecording) {
            this.recorder.stop();
        } else {
            if (!AudioRecorder.isSupported()) {
                this.statusEl.textContent = '⚠️ 浏览器不支持录音';
                this.statusEl.classList.add('active');
                return;
            }
            this.recorder.reset();
            this.btnPlayback.disabled = true;
            this.statusEl.textContent = '';
            this.recorder.start();
        }
    }

    updateRecUI(status) {
        switch (status) {
            case 'recording':
                this.btnRecord.classList.add('recording');
                this.statusEl.textContent = '🎤 录音中...大声跟读！';
                this.statusEl.classList.add('active');
                break;
            case 'recorded':
                this.btnRecord.classList.remove('recording');
                this.statusEl.textContent = '✅ 点击 ▶️ 回放';
                this.btnPlayback.disabled = false;
                if (this.currentWord) {
                    this.completedWords.add(this.currentWord.text);
                    this.renderWordList();
                }
                break;
            case 'error':
                this.btnRecord.classList.remove('recording');
                this.statusEl.textContent = '⚠️ 录音失败，请检查麦克风';
                this.statusEl.classList.add('active');
                break;
        }
    }

    async playMyVoice() {
        if (!this.recorder.hasRecording()) return;
        this.btnPlayback.disabled = true;
        this.btnPlayback.textContent = '▶️ ...';
        this.statusEl.textContent = '🔊 播放你的录音，对比差异';
        this.statusEl.classList.add('active');
        await this.recorder.play();
        this.btnPlayback.disabled = false;
        this.btnPlayback.textContent = '▶️ 回放';
        this.statusEl.textContent = '✅ 可再次听示范或重新录音';
        setTimeout(() => this.statusEl.classList.remove('active'), 2000);
    }

    levelLabel(l) {
        return { beginner: '🔰', intermediate: '⭐', advanced: '💎' }[l] || l;
    }

    esc(t) { const d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
    escAttr(t) { return t.replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }

    destroy() { this.synthesizer.stop(); this.recorder.destroy(); }
}
