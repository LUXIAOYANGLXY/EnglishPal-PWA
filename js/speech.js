/**
 * EnglishPal - Speech Module
 * Encapsulates Web Speech API (SpeechRecognition, SpeechSynthesis)
 * and MediaRecorder API for voice recording and playback.
 */

// ============================================================
// SpeechRecognizer - Voice to Text
// ============================================================
class SpeechRecognizer {
    constructor(lang = 'en-US') {
        this.lang = lang;
        this.recognition = null;
        this.isListening = false;
        this.onResult = null;
        this.onStatusChange = null;
        this.onError = null;

        // Check browser support
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            this.recognition = new SpeechRecognition();
            this.recognition.lang = this.lang;
            this.recognition.interimResults = true;
            this.recognition.continuous = true;
            this.recognition.maxAlternatives = 1;

            this.recognition.onresult = (event) => {
                let interim = '';
                let final = '';
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const transcript = event.results[i][0].transcript;
                    if (event.results[i].isFinal) {
                        final += transcript;
                    } else {
                        interim += transcript;
                    }
                }
                if (this.onResult) {
                    this.onResult({ final, interim });
                }
            };

            this.recognition.onerror = (event) => {
                console.error('SpeechRecognition error:', event.error);
                this.isListening = false;
                if (this.onStatusChange) this.onStatusChange('error');
                if (this.onError) this.onError(event.error);
            };

            this.recognition.onend = () => {
                // Auto-restart if still supposed to be listening
                if (this.isListening) {
                    try {
                        this.recognition.start();
                    } catch (e) {
                        this.isListening = false;
                        if (this.onStatusChange) this.onStatusChange('idle');
                    }
                } else {
                    if (this.onStatusChange) this.onStatusChange('idle');
                }
            };

            this.recognition.onspeechstart = () => {
                if (this.onStatusChange) this.onStatusChange('speaking');
            };

            this.recognition.onspeechend = () => {
                if (this.onStatusChange) this.onStatusChange('processing');
            };
        }
    }

    static isSupported() {
        return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    }

    setLanguage(lang) {
        this.lang = lang;
        if (this.recognition) {
            this.recognition.lang = lang;
        }
    }

    start() {
        if (!this.recognition) {
            if (this.onError) this.onError('not-supported');
            return false;
        }
        if (this.isListening) return false;
        this.isListening = true;
        try {
            this.recognition.start();
            if (this.onStatusChange) this.onStatusChange('listening');
            return true;
        } catch (e) {
            console.error('SpeechRecognition start error:', e);
            this.isListening = false;
            return false;
        }
    }

    stop() {
        if (!this.recognition || !this.isListening) return;
        this.isListening = false;
        try {
            this.recognition.stop();
        } catch (e) {
            console.error('SpeechRecognition stop error:', e);
        }
    }

    abort() {
        if (!this.recognition) return;
        this.isListening = false;
        try {
            this.recognition.abort();
        } catch (e) {
            console.error('SpeechRecognition abort error:', e);
        }
    }
}

// ============================================================
// SpeechSynthesizer - Text to Voice
// ============================================================
class SpeechSynthesizer {
    constructor() {
        this.synth = window.speechSynthesis;
        this.voice = null;
        this.rate = 0.9;   // slightly slower for learners
        this.pitch = 1.0;
        this.volume = 1.0;
    }

    static isSupported() {
        return !!window.speechSynthesis;
    }

    /**
     * Get available English voices, sorted by quality.
     */
    getEnglishVoices(langPrefix = 'en') {
        // Voices load asynchronously; force-load if needed
        let voices = this.synth.getVoices();
        if (voices.length === 0) return [];

        return voices
            .filter(v => v.lang.startsWith(langPrefix))
            .sort((a, b) => {
                // Prefer native/local voices over default
                const scoreA = (a.localService ? 2 : 0) + (a.name.includes('Natural') ? 1 : 0);
                const scoreB = (b.localService ? 2 : 0) + (b.name.includes('Natural') ? 1 : 0);
                return scoreB - scoreA;
            });
    }

    /**
     * Pick the best voice for a given language.
     */
    pickBestVoice(lang = 'en-US') {
        const voices = this.getEnglishVoices(lang.split('-')[0]);
        if (voices.length === 0) return null;

        // Prefer the exact lang match
        const exact = voices.find(v => v.lang === lang);
        if (exact) return exact;

        // Then any local voice
        const local = voices.find(v => v.localService);
        if (local) return local;

        return voices[0];
    }

    speak(text, lang = 'en-US') {
        return new Promise((resolve) => {
            if (!this.synth) {
                console.warn('SpeechSynthesis not supported');
                resolve();
                return;
            }

            // Cancel any ongoing speech
            this.synth.cancel();

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = lang;
            utterance.rate = this.rate;
            utterance.pitch = this.pitch;
            utterance.volume = this.volume;

            const voice = this.pickBestVoice(lang);
            if (voice) {
                utterance.voice = voice;
            }

            utterance.onend = () => resolve();
            utterance.onerror = (e) => {
                console.error('SpeechSynthesis error:', e);
                resolve();
            };

            this.synth.speak(utterance);
        });
    }

    stop() {
        if (this.synth) {
            this.synth.cancel();
        }
    }
}

// ============================================================
// AudioRecorder - Record and Playback Voice
// ============================================================
class AudioRecorder {
    constructor() {
        this.mediaRecorder = null;
        this.audioChunks = [];
        this.audioBlob = null;
        this.audioUrl = null;
        this.isRecording = false;
        this.stream = null;
        this.onStatusChange = null;
        this.audioElement = null;
    }

    static isSupported() {
        return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    }

    async start() {
        if (this.isRecording) return false;

        try {
            this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            this.audioChunks = [];

            const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
                ? 'audio/webm;codecs=opus'
                : 'audio/webm';

            this.mediaRecorder = new MediaRecorder(this.stream, { mimeType });

            this.mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    this.audioChunks.push(event.data);
                }
            };

            this.mediaRecorder.onstop = () => {
                this.audioBlob = new Blob(this.audioChunks, { type: mimeType });
                if (this.audioUrl) {
                    URL.revokeObjectURL(this.audioUrl);
                }
                this.audioUrl = URL.createObjectURL(this.audioBlob);

                // Release microphone
                if (this.stream) {
                    this.stream.getTracks().forEach(track => track.stop());
                    this.stream = null;
                }

                if (this.onStatusChange) this.onStatusChange('recorded');
            };

            this.mediaRecorder.start();
            this.isRecording = true;
            if (this.onStatusChange) this.onStatusChange('recording');
            return true;
        } catch (e) {
            console.error('AudioRecorder start error:', e);
            if (this.onStatusChange) this.onStatusChange('error');
            return false;
        }
    }

    stop() {
        if (!this.mediaRecorder || !this.isRecording) return;
        this.isRecording = false;
        try {
            if (this.mediaRecorder.state === 'recording') {
                this.mediaRecorder.stop();
            }
        } catch (e) {
            console.error('AudioRecorder stop error:', e);
        }
    }

    play() {
        return new Promise((resolve) => {
            if (!this.audioUrl) {
                resolve();
                return;
            }

            // Stop any currently playing audio
            if (this.audioElement) {
                this.audioElement.pause();
                this.audioElement = null;
            }

            this.audioElement = new Audio(this.audioUrl);
            this.audioElement.onended = () => resolve();
            this.audioElement.onerror = () => {
                console.error('Audio playback error');
                resolve();
            };
            this.audioElement.play().catch(e => {
                console.error('Audio play error:', e);
                resolve();
            });
        });
    }

    stopPlayback() {
        if (this.audioElement) {
            this.audioElement.pause();
            this.audioElement = null;
        }
    }

    hasRecording() {
        return !!this.audioUrl;
    }

    reset() {
        this.stopPlayback();
        if (this.audioUrl) {
            URL.revokeObjectURL(this.audioUrl);
            this.audioUrl = null;
        }
        this.audioBlob = null;
        this.audioChunks = [];
    }

    destroy() {
        this.reset();
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
        }
    }
}
