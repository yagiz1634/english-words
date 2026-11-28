:root {
    --bg-color: #0f172a;
    --card-bg: #1e293b;
    --text-color: #f8fafc;
    --primary: #3b82f6;
    --primary-hover: #2563eb;
    --success: #10b981;
    --danger: #ef4444;
    --warning: #f59e0b;
    --highlight-en: #38bdf8;
    --highlight-tr: #fbbf24;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

body {
    background-color: var(--bg-color);
    color: var(--text-color);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 16px;
}

.container {
    width: 100%;
    max-width: 600px;
    background-color: var(--card-bg);
    border-radius: 16px;
    padding: 24px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
}

/* Üst Bar */
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 16px;
    border-bottom: 1px solid #334155;
    padding-bottom: 14px;
}

.mode-btn {
    background: none;
    border: 2px solid #334155;
    color: var(--text-color);
    padding: 8px 14px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    font-size: 0.9rem;
    transition: all 0.2s;
}

.mode-btn.active {
    border-color: var(--primary);
    background-color: rgba(59, 130, 246, 0.12);
    color: var(--primary);
}

.mode-btn.wrong-mode.active {
    border-color: var(--warning);
    background-color: rgba(245, 158, 11, 0.12);
    color: var(--warning);
}

/* Tıklanabilir Doğru Sayacı */
.correct-badge-btn {
    font-size: 0.95rem;
    font-weight: bold;
    color: var(--success);
    background: #0f172a;
    padding: 8px 14px;
    border-radius: 8px;
    border: 1px solid #334155;
    cursor: pointer;
    transition: all 0.2s;
}

.correct-badge-btn:hover {
    border-color: var(--success);
    background: rgba(16, 185, 129, 0.1);
    transform: translateY(-1px);
}

/* Seviye Seçim Çubuğu */
.level-filter-bar {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-bottom: 20px;
}

.level-chip {
    flex: 1;
    max-width: 80px;
    background-color: #0f172a;
    color: #94a3b8;
    border: 1px solid #334155;
    padding: 6px 0;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.15s ease;
}

.level-chip:hover {
    border-color: #60a5fa;
    color: #f8fafc;
}

.level-chip.active {
    background-color: rgba(59, 130, 246, 0.2);
    border-color: var(--primary);
    color: #60a5fa;
}

/* Soru Kutusu */
.question-box {
    text-align: center;
    margin: 18px 0 22px;
    position: relative;
}

.badge {
    background-color: #334155;
    color: #38bdf8;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: bold;
    text-transform: uppercase;
}

.word-title {
    font-size: 2.5rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    margin-top: 10px;
    color: #60a5fa;
    word-break: break-word;
}

/* Örnek Cümle Kutusu */
.example-box {
    margin-top: 14px;
    background-color: #0f172a;
    border: 1px solid #334155;
    border-radius: 12px;
    padding: 12px 16px;
    text-align: center;
}

.example-en {
    font-size: 1rem;
    line-height: 1.5;
    color: #cbd5e1;
}

.example-tr {
    margin-top: 8px;
    padding-top: 8px;
    border-top: 1px dashed #334155;
    font-size: 0.94rem;
    line-height: 1.45;
    color: #cbd5e1;
}

/* Cümle İçindeki Renkli Vurgular (Beyaz Değil) */
.word-highlight-en {
    color: var(--highlight-en);
    font-weight: 700;
}

.word-highlight-tr {
    color: var(--highlight-tr);
    font-weight: 700;
}

/* Seçenekler Grid */
.options-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 22px;
}

.option-btn {
    background-color: #334155;
    color: var(--text-color);
    border: none;
    padding: 15px 14px;
    border-radius: 12px;
    font-size: 1.05rem;
    cursor: pointer;
    transition: transform 0.1s, background-color 0.2s;
}

.option-btn:hover:not(:disabled) {
    background-color: #475569;
    transform: translateY(-2px);
}

.option-btn:disabled {
    cursor: not-allowed;
    opacity: 0.85;
}

/* 5. Seçenek: Bilmiyorum Butonu */
.option-btn.idk-btn {
    grid-column: 1 / -1;
    background-color: transparent;
    border: 1.5px dashed #475569;
    color: #94a3b8;
    font-size: 0.95rem;
    padding: 12px;
    margin-top: 2px;
}

.option-btn.idk-btn:hover:not(:disabled) {
    background-color: rgba(148, 163, 184, 0.1);
    border-color: #94a3b8;
    color: #f8fafc;
}

.option-btn.correct {
    background-color: var(--success) !important;
    border-color: var(--success) !important;
    color: white;
    font-weight: bold;
}

.option-btn.wrong {
    background-color: var(--danger) !important;
    border-color: var(--danger) !important;
    color: white;
}

/* Geri Bildirim ve Alt Butonlar */
.feedback-area {
    text-align: center;
    min-height: 55px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.status-text {
    font-size: 1.1rem;
    font-weight: bold;
    margin-bottom: 12px;
}

.next-btn {
    background-color: var(--primary);
    color: white;
    border: none;
    padding: 12px 28px;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.2s;
    display: none;
    width: 100%;
    max-width: 280px;
}

.next-btn:hover {
    background-color: var(--primary-hover);
}

.warning-btn {
    background-color: var(--warning);
    margin-top: 10px;
}

/* Doğru Kelimeler Modal Penceresi */
.modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.85);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    z-index: 1000;
}

.modal-box {
    background: var(--card-bg);
    border: 1px solid #334155;
    border-radius: 16px;
    width: 100%;
    max-width: 480px;
    max-height: 80vh;
    display: flex;
    flex-direction: column;
    padding: 20px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
    padding-bottom: 10px;
    border-bottom: 1px solid #334155;
}

.modal-header h3 {
    font-size: 1.05rem;
    color: var(--success);
}

.modal-close-btn {
    background: #334155;
    border: none;
    color: #f8fafc;
    width: 30px;
    height: 30px;
    border-radius: 8px;
    font-size: 1rem;
    cursor: pointer;
}

.modal-search {
    width: 100%;
    background: #0f172a;
    border: 1px solid #334155;
    color: #f8fafc;
    padding: 10px 14px;
    border-radius: 8px;
    font-size: 0.9rem;
    margin-bottom: 12px;
    outline: none;
}

.modal-search:focus {
    border-color: var(--primary);
}

.correct-list-container {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-right: 4px;
}

.correct-word-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #0f172a;
    padding: 10px 14px;
    border-radius: 10px;
    border: 1px solid #1e293b;
}

.cw-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.cw-en {
    font-weight: 700;
    color: #60a5fa;
    font-size: 1rem;
}

.cw-tr {
    color: #cbd5e1;
    font-size: 0.88rem;
}

.cw-meta {
    display: flex;
    align-items: center;
    gap: 8px;
}

.cw-level {
    font-size: 0.72rem;
    background: #1e293b;
    color: #38bdf8;
    padding: 2px 8px;
    border-radius: 10px;
    font-weight: bold;
}

.cw-remove-btn {
    background: transparent;
    border: none;
    color: #64748b;
    cursor: pointer;
    font-size: 0.9rem;
    padding: 4px;
}

.cw-remove-btn:hover {
    color: var(--danger);
}

.empty-list-msg {
    text-align: center;
    color: #94a3b8;
    font-size: 0.9rem;
    padding: 24px 0;
}

.hidden {
    display: none !important;
}

/* Mobil Uyum */
@media (max-width: 480px) {
    .options-grid {
        grid-template-columns: 1fr;
    }
    .word-title {
        font-size: 2.2rem;
    }
    .example-en {
        font-size: 0.94rem;
    }
    .example-tr {
        font-size: 0.88rem;
    }
}
