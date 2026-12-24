(function () {
    const lessonCache = {};

    async function loadCourseLesson(cid) {
        if (lessonCache[cid]) return lessonCache[cid];
        try {
            const res = await fetch(`../data/lessons/${cid}.json`, { cache: 'no-store' });
            if (!res.ok) return {};
            const data = await res.json();
            lessonCache[cid] = data || {};
            return lessonCache[cid];
        } catch (err) {
            console.error('โหลดไฟล์บทเรียนไม่สำเร็จ:', err);
            return {};
        }
    }

    function renderLessonHTML(lesson) {
        const sectionsHtml = (lesson.sections || []).map((s) => `
            <div class="space-y-1.5">
                <div class="font-bold text-slate-800 text-sm">${s.heading || ''}</div>
                <ul class="list-disc pl-5 text-sm text-slate-700 space-y-1">
                    ${(s.items || []).map((li) => `<li>${li}</li>`).join('')}
                </ul>
            </div>
        `).join('');

        const interactionsHtml = (lesson.interactions || []).length
            ? `<div class="rounded-xl bg-indigo-50 border border-indigo-200 p-4 text-sm text-indigo-950 space-y-1">
                   <div class="font-bold">สื่ออินเทอร์แอกชันที่แนะนำ</div>
                   <ul class="list-disc pl-5 space-y-0.5">
                       ${lesson.interactions.map((x) => `<li>${x}</li>`).join('')}
                   </ul>
               </div>`
            : '';

        return `
            <div class="space-y-4">
                ${lesson.intro ? `<p class="text-sm text-slate-700 leading-relaxed">${lesson.intro}</p>` : ''}
                ${lesson.definition ? `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm"><span class="font-bold text-slate-900">นิยาม:</span> ${lesson.definition}</div>` : ''}
                ${sectionsHtml}
                ${lesson.summary ? `<div class="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-950"><span class="font-bold">สรุป:</span> ${lesson.summary}</div>` : ''}
                ${interactionsHtml}
            </div>
        `;
    }

    async function tryHydrate() {
        const box = document.getElementById('lessonContentBox');
        if (!box || box.dataset.hydrated === 'true') return;

        // ถ้าในหน้าเว็บมีฟังก์ชัน hydrateLessonContent และ key ถูกส่งมาอยู่แล้ว ให้ทำงานตามนั้นได้ด้วย
        const headerText = document.body.innerText || '';
        const cidMatch = headerText.match(/รหัสวิชา\s+([A-Za-z]+\d+)/i);
        if (!cidMatch) return;

        const cid = cidMatch[1].toLowerCase(); // เช่น c01
        const bank = await loadCourseLesson(cid);
        const keys = Object.keys(bank);
        if (!keys.length) return;

        // หาคีย์ให้ตรงกับหัวข้อที่เปิดอยู่ (ถ้ามีหลายหัวข้อในไฟล์)
        let selectedKey = keys[0];
        const topicMatch = headerText.match(/—\s*(\d+\.\d+)/);
        if (topicMatch) {
            const found = keys.find((k) => {
                const item = bank[k];
                return item && (k.includes(topicMatch[1]) || (item.title && item.title.includes(topicMatch[1])));
            });
            if (found) selectedKey = found;
        }

        const lesson = bank[selectedKey];
        if (!lesson) return;

        box.innerHTML = renderLessonHTML(lesson);
        box.dataset.hydrated = 'true';
    }

    // เฝ้าดูการเปลี่ยนแปลงของหน้าเว็บ (เพราะ lessons/index.html วาดหน้าใหม่ด้วย JS ตลอดเวลา)
    const observer = new MutationObserver(() => {
        tryHydrate();
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            tryHydrate();
            observer.observe(document.body, { childList: true, subtree: true });
        });
    } else {
        tryHydrate();
        observer.observe(document.body, { childList: true, subtree: true });
    }
})();
