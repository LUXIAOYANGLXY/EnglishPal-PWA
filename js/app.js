/**
 * EnglishPal PWA - Main App
 * Bottom navigation, PWA registration, module lifecycle
 */

class EnglishPalApp {
    constructor() {
        this.currentTab = 'translate';
        this.modules = {};
        this.deferredPrompt = null;
        this.init();
    }

    init() {
        // ---- Bottom Navigation ----
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.dataset.tab;
                this.switchTab(tab);
            });
        });

        // ---- PWA Install Prompt ----
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            this.deferredPrompt = e;
            const btn = document.getElementById('btn-install');
            if (btn) btn.style.display = 'block';
        });

        document.getElementById('btn-install').addEventListener('click', async () => {
            if (!this.deferredPrompt) return;
            this.deferredPrompt.prompt();
            const result = await this.deferredPrompt.userChoice;
            console.log('PWA install:', result.outcome);
            this.deferredPrompt = null;
            document.getElementById('btn-install').style.display = 'none';
        });

        // Hide install button if already in standalone mode
        if (window.matchMedia('(display-mode: standalone)').matches) {
            const btn = document.getElementById('btn-install');
            if (btn) btn.style.display = 'none';
        }

        // ---- Service Worker Registration ----
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('service-worker.js')
                .then(reg => console.log('[SW] Registered:', reg.scope))
                .catch(err => console.warn('[SW] Registration failed:', err));
        }

        // ---- Activate Default Tab ----
        this.activateModule('translate');

        // ---- Handle URL params for shortcuts ----
        const params = new URLSearchParams(window.location.search);
        const tabParam = params.get('tab');
        if (tabParam && ['translate', 'pronounce', 'conversation'].includes(tabParam)) {
            this.switchTab(tabParam);
        }

        console.log('📱 EnglishPal PWA ready!');
    }

    switchTab(tabName) {
        if (this.currentTab === tabName) return;

        // Deactivate current
        this.deactivateModule(this.currentTab);

        // Update nav
        document.querySelectorAll('.nav-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.tab === tabName);
        });

        // Update panels
        document.querySelectorAll('.page-panel').forEach(p => {
            p.classList.toggle('active', p.id === `panel-${tabName}`);
        });

        // Scroll to top
        document.getElementById('main-content').scrollTop = 0;

        // Activate new
        this.currentTab = tabName;
        this.activateModule(tabName);
    }

    activateModule(tabName) {
        switch (tabName) {
            case 'translate':
                if (!this.modules.translate) this.modules.translate = new TranslateModule();
                break;
            case 'pronounce':
                if (!this.modules.pronounce) this.modules.pronounce = new PronounceModule();
                break;
            case 'conversation':
                if (!this.modules.conversation) this.modules.conversation = new ConversationModule();
                break;
        }
    }

    deactivateModule(tabName) {
        const mod = this.modules[tabName];
        if (mod && mod.destroy) mod.destroy();
    }
}

// ---- Boot ----
document.addEventListener('DOMContentLoaded', () => {
    window.app = new EnglishPalApp();
});
