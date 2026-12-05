/* ==========================================================================
   FitLife Fitness Salonu - Görsel Admin Panel (Backend Yok / Demo State)
   ========================================================================== */

(function () {
    'use strict';

    // --- Demo Veri Setleri (Sadece Görsel Önizleme) ---
    let members = [
        { id: 101, name: 'Ahmet Yılmaz', email: 'ahmet.yilmaz@mail.com', phone: '0532 411 22 33', pkg: 'VIP Gold Yıllık', endDate: '14.11.2027', status: 'Aktif' },
        { id: 102, name: 'Zeynep Kaya', email: 'zeynep.kaya@mail.com', phone: '0544 320 19 88', pkg: 'Reformer Pilates & Yoga', endDate: '22.12.2026', status: 'Süresi Yaklaşıyor' },
        { id: 103, name: 'Mert Demir', email: 'mert.demir@mail.com', phone: '0505 889 45 12', pkg: 'Crossfit & Fonksiyonel', endDate: '05.06.2027', status: 'Aktif' },
        { id: 104, name: 'Elif Arslan', email: 'elif.arslan@mail.com', phone: '0533 612 77 90', pkg: 'Personal Training (PT)', endDate: '18.03.2027', status: 'Aktif' },
        { id: 105, name: 'Caner Öztürk', email: 'caner.ozturk@mail.com', phone: '0538 901 34 56', pkg: 'Standart Aylık', endDate: '01.12.2026', status: 'Pasif' },
        { id: 106, name: 'Selin Aydın', email: 'selin.aydin@mail.com', phone: '0541 209 65 43', pkg: 'VIP Gold Yıllık', endDate: '28.12.2026', status: 'Süresi Yaklaşıyor' },
        { id: 107, name: 'Burak Çelik', email: 'burak.celik@mail.com', phone: '0536 774 11 09', pkg: 'Crossfit & Fonksiyonel', endDate: '19.08.2027', status: 'Aktif' }
    ];

    let trainers = [
        { id: 1, name: 'Kerem Şahin', role: 'Baş Antrenör & Vücut Geliştirme', students: 34, rating: '4.9', status: 'Aktif', img: 'img/team/team-1.jpg' },
        { id: 2, name: 'Deniz Aksoy', role: 'Reformer Pilates & Yoga', students: 28, rating: '5.0', status: 'Aktif', img: 'img/team/team-2.jpg' },
        { id: 3, name: 'Emre Yıldız', role: 'Crossfit & Fonksiyonel Güç', students: 31, rating: '4.8', status: 'Aktif', img: 'img/team/team-3.jpg' },
        { id: 4, name: 'Buse Karaca', role: 'Kardiyo & HIIT Uzmanı', students: 22, rating: '4.9', status: 'İzinli', img: 'img/team/team-4.jpg' },
        { id: 5, name: 'Volkan Güneş', role: 'Personal Training & Beslenme', students: 26, rating: '4.9', status: 'Aktif', img: 'img/team/team-5.jpg' },
        { id: 6, name: 'Melis Koç', role: 'Mobilite & Esneklik Koçu', students: 19, rating: '4.7', status: 'Aktif', img: 'img/team/team-6.jpg' }
    ];

    let classesList = [
        { id: 1, name: 'Sabah Kardiyo & HIIT', trainer: 'Buse Karaca', day: 'Pazartesi / Çarşamba', time: '08:30', enrolled: 16, capacity: 20, hall: 'Stüdyo A' },
        { id: 2, name: 'Crossfit WOD', trainer: 'Emre Yıldız', day: 'Her Gün', time: '12:00', enrolled: 14, capacity: 15, hall: 'Crossfit Alanı' },
        { id: 3, name: 'Reformer Pilates', trainer: 'Deniz Aksoy', day: 'Salı / Perşembe', time: '14:30', enrolled: 10, capacity: 10, hall: 'Pilates Stüdyosu' },
        { id: 4, name: 'Güç & Hipertrofi', trainer: 'Kerem Şahin', day: 'Pazartesi / Cuma', time: '18:00', enrolled: 18, capacity: 25, hall: 'Ağırlık Alanı' },
        { id: 5, name: 'Akşam Yoga & Esneme', trainer: 'Melis Koç', day: 'Çarşamba / Cuma', time: '20:00', enrolled: 12, capacity: 18, hall: 'Stüdyo B' }
    ];

    let packages = [
        { id: 1, name: 'Personal Training (PT)', price: '4.500 ₺', period: '/ Ay', activeMembers: 68, featured: false, features: ['Birebir Özel Antrenör', 'Kişiye Özel Beslenme Planı', 'Aylık Vücut Analizi (InBody)', 'Spa & Sauna Kullanımı'] },
        { id: 2, name: 'VIP Gold Yıllık Üyelik', price: '18.900 ₺', period: '/ Yıl', activeMembers: 312, featured: true, features: ['Tüm Alanlara Sınırsız Erişim', 'Ücretsiz Grup Dersleri', 'Spa, Sauna & Masaj İndirimi', '2 Ay Üyelik Dondurma Hakkı'] },
        { id: 3, name: 'Crossfit & Fonksiyonel', price: '2.400 ₺', period: '/ Ay', activeMembers: 145, featured: false, features: ['Günlük WOD Antrenmanları', 'Olimpik Kaldırış Ekipmanları', 'Koç Eşliğinde Teknik Takip', 'Haftalık Performans Ölçümü'] },
        { id: 4, name: 'Reformer Pilates & Yoga', price: '2.900 ₺', period: '/ Ay', activeMembers: 124, featured: false, features: ['Haftada 3 Seans Reformer', 'Postür ve Esneklik Analizi', 'Butik Stüdyo Ortamı', 'Uzman Kadın Eğitmenler'] }
    ];

    let announcements = [
        { id: 1, title: 'Yeni Yıl VIP Gold Üyelikte %25 İndirim!', category: 'Kampanya', date: '12.12.2026', published: true, desc: 'Aralık ayı boyunca yıllık VIP Gold üyeliklerde geçerli erken kayıt fırsatı.' },
        { id: 2, title: 'Sauna ve Spa Alanı Bakım Duyurusu', category: 'Bilgilendirme', date: '09.12.2026', published: true, desc: 'Pazar günü 07:00 - 10:00 arası rutin hijyen ve buhar bakımı yapılacaktır.' },
        { id: 3, title: 'FitLife Kış Crossfit Turnuvası Başvuruları', category: 'Etkinlik', date: '04.12.2026', published: false, desc: 'Üyeler arası ödüllü kış meydan okuması kayıtları resepsiyonda başladı.' }
    ];

    let messages = [
        { id: 1, sender: 'Oğuzhan Tekin', email: 'oguzhan@mail.com', subject: 'VIP Üyelik Fiyat Bilgisi', date: 'Bugün, 10:15', unread: true, body: 'Merhaba, eşimle birlikte yıllık VIP Gold paketine kayıt olmak istiyoruz. Çift indiriminiz mevcut mu?' },
        { id: 2, sender: 'Merve Şimşek', email: 'merve.simsek@mail.com', subject: 'Reformer Pilates Deneme Dersi', date: 'Dün, 17:40', unread: true, body: 'Salı akşamları için boş kontenjanınız var mı? Ücretsiz deneme dersine katılmak istiyorum.' },
        { id: 3, sender: 'Hakan Korkmaz', email: 'hakan.k@mail.com', subject: 'Üyelik Dondurma Talebi', date: '10.12.2026', unread: false, body: 'İş seyahati nedeniyle üyeliğimi 15 günlüğüne dondurmak istiyorum, yardımcı olur musunuz?' }
    ];

    const pageTitles = {
        dashboard: { title: 'Genel Bakış', sub: 'FitLife Fitness Salonu anlık yönetim özeti' },
        members: { title: 'Üye Yönetimi', sub: 'Kayıtlı üyeleri görüntüleyin, filtreleyin veya yeni üye ekleyin' },
        trainers: { title: 'Eğitmen Kadrosu', sub: 'Antrenör performansı ve uzmanlık dağılımı' },
        classes: { title: 'Ders Programı', sub: 'Haftalık grup dersleri ve kontenjan durumu' },
        packages: { title: 'Üyelik Paketleri', sub: 'Aktif paket fiyatları ve üye dağılımı' },
        announcements: { title: 'Duyurular & Kampanyalar', sub: 'Web sitesinde yayınlanan duyuruları yönetin' },
        messages: { title: 'Gelen Mesajlar', sub: 'İletişim formundan gelen üye ve ziyaretçi talepleri' },
        settings: { title: 'Salon Ayarları', sub: 'Tesis bilgileri, çalışma saatleri ve panel tema rengi' }
    };

    // --- Yardımcı Fonksiyonlar ---
    function getInitials(name) {
        return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    }

    function getStatusBadge(status) {
        if (status === 'Aktif') return '<span class="status-badge badge-active">Aktif</span>';
        if (status === 'Süresi Yaklaşıyor' || status === 'İzinli') return `<span class="status-badge badge-warning">${status}</span>`;
        return `<span class="status-badge badge-passive">${status}</span>`;
    }

    function showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `admin-toast ${type}`;
        const icon = type === 'success' ? 'fa-check-circle' : 'fa-info-circle';
        toast.innerHTML = `<i class="fa ${icon}"></i><span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(30px)';
            toast.style.transition = 'all 0.25s ease';
            setTimeout(() => toast.remove(), 250);
        }, 2800);
    }

    // --- Navigasyon ---
    function switchSection(sectionId) {
        document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
        document.querySelectorAll('.nav-item-btn').forEach(b => b.classList.remove('active'));

        const target = document.getElementById('section-' + sectionId);
        if (target) target.classList.add('active');

        const btn = document.querySelector(`.nav-item-btn[data-section="${sectionId}"]`);
        if (btn) btn.classList.add('active');

        const meta = pageTitles[sectionId] || pageTitles.dashboard;
        document.getElementById('pageTitle').textContent = meta.title;
        document.getElementById('pageSubtitle').textContent = meta.sub;

        // Mobilde sidebar kapat
        closeSidebar();
    }

    function closeSidebar() {
        document.getElementById('adminSidebar').classList.remove('open');
        document.getElementById('sidebarOverlay').classList.remove('open');
    }

    // --- Render Fonksiyonları ---
    function renderKPIs() {
        const activeCount = members.filter(m => m.status === 'Aktif').length;
        const totalDisplay = 1240 + members.length;
        document.getElementById('kpiTotalMembers').textContent = totalDisplay.toLocaleString('tr-TR');
        document.getElementById('kpiActiveTrainers').textContent = trainers.filter(t => t.status === 'Aktif').length + ' / ' + trainers.length;
        document.getElementById('badgeMemberCount').textContent = members.length;
        const unreadCount = messages.filter(m => m.unread).length;
        const msgBadge = document.getElementById('badgeUnreadMessages');
        msgBadge.textContent = unreadCount;
        msgBadge.style.display = unreadCount > 0 ? 'inline-block' : 'none';
        // Dashboard son üyeler
        const recentBody = document.getElementById('dashboardRecentMembers');
        recentBody.innerHTML = members.slice(0, 5).map(m => `
            <tr>
                <td>
                    <div class="user-cell">
                        <div class="user-initials">${getInitials(m.name)}</div>
                        <div><strong>${m.name}</strong><small>${m.email}</small></div>
                    </div>
                </td>
                <td>${m.pkg}</td>
                <td>${m.endDate}</td>
                <td>${getStatusBadge(m.status)}</td>
            </tr>
        `).join('');

        // Dashboard bugünkü dersler
        const todayWrap = document.getElementById('dashboardTodayClasses');
        todayWrap.innerHTML = classesList.slice(0, 4).map(c => {
            const pct = Math.round((c.enrolled / c.capacity) * 100);
            return `
                <div class="today-class-item">
                    <div style="display:flex;align-items:center;gap:12px;">
                        <div class="class-time-pill">${c.time}</div>
                        <div>
                            <strong style="color:#fff;display:block;font-size:14px;">${c.name}</strong>
                            <small style="color:var(--text-muted);">${c.trainer} • ${c.hall}</small>
                        </div>
                    </div>
                    <div style="text-align:right;">
                        <span style="font-size:12px;font-weight:700;color:${pct >= 90 ? 'var(--primary-color)' : 'var(--success)'};">${c.enrolled}/${c.capacity}</span>
                        <small style="display:block;color:var(--text-muted);font-size:11px;">Doluluk %${pct}</small>
                    </div>
                </div>
            `;
        }).join('');

        // Unused variable guard
        void activeCount;
    }

    function renderMembers() {
        const query = (document.getElementById('memberSearchInput').value || '').toLowerCase();
        const statusFilter = document.getElementById('memberStatusFilter').value;

        const filtered = members.filter(m => {
            const matchesText = m.name.toLowerCase().includes(query) || m.email.toLowerCase().includes(query) || m.pkg.toLowerCase().includes(query);
            const matchesStatus = statusFilter === 'Tümü' || m.status === statusFilter;
            return matchesText && matchesStatus;
        });

        const tbody = document.getElementById('membersTableBody');
        if (!filtered.length) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--text-muted);">Aramanızla eşleşen üye bulunamadı.</td></tr>`;
            return;
        }

        tbody.innerHTML = filtered.map(m => `
            <tr>
                <td>
                    <div class="user-cell">
                        <div class="user-initials">${getInitials(m.name)}</div>
                        <div><strong>${m.name}</strong><small>${m.email}</small></div>
                    </div>
                </td>
                <td>${m.phone}</td>
                <td><strong>${m.pkg}</strong></td>
                <td>${m.endDate}</td>
                <td>${getStatusBadge(m.status)}</td>
                <td>
                    <div style="display:flex;gap:6px;">
                        <button class="action-icon-btn success" title="Durum Değiştir" onclick="window.toggleMemberStatus(${m.id})"><i class="fa fa-refresh"></i></button>
                        <button class="action-icon-btn danger" title="Üyeyi Sil" onclick="window.deleteMember(${m.id})"><i class="fa fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    function renderTrainers() {
        const grid = document.getElementById('trainersGrid');
        grid.innerHTML = trainers.map(t => `
            <div class="trainer-card">
                <div class="trainer-cover">
                    <img src="${t.img}" alt="${t.name}">
                    ${getStatusBadge(t.status)}
                </div>
                <div class="trainer-info">
                    <h4>${t.name}</h4>
                    <span class="trainer-role">${t.role}</span>
                    <div class="trainer-stats">
                        <div><span>Aktif Öğrenci</span><strong>${t.students}</strong></div>
                        <div><span>Puan</span><strong><i class="fa fa-star" style="color:#f59e0b;font-size:13px;"></i> ${t.rating}</strong></div>
                        <div><span>Deneyim</span><strong>5+ Yıl</strong></div>
                    </div>
                    <div style="display:flex;gap:8px;">
                        <button class="btn-admin btn-outline-admin btn-sm-admin" style="flex:1;justify-content:center;" onclick="window.toggleTrainerStatus(${t.id})">
                            <i class="fa fa-exchange"></i> Durum Değiştir
                        </button>
                        <button class="action-icon-btn danger" title="Kaldır" onclick="window.deleteTrainer(${t.id})"><i class="fa fa-trash"></i></button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function renderClasses() {
        const tbody = document.getElementById('classesTableBody');
        tbody.innerHTML = classesList.map(c => {
            const pct = Math.min(100, Math.round((c.enrolled / c.capacity) * 100));
            return `
                <tr>
                    <td><strong style="color:#fff;">${c.name}</strong></td>
                    <td>${c.trainer}</td>
                    <td>${c.day}</td>
                    <td><span class="class-time-pill" style="padding:3px 9px;font-size:12.5px;">${c.time}</span></td>
                    <td>${c.hall}</td>
                    <td>
                        <div class="capacity-bar"><div class="capacity-fill" style="width:${pct}%"></div></div>
                        <span style="font-size:12.5px;">${c.enrolled}/${c.capacity}</span>
                    </td>
                    <td>
                        <button class="action-icon-btn danger" title="Dersi Sil" onclick="window.deleteClass(${c.id})"><i class="fa fa-trash"></i></button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    function renderPackages() {
        const grid = document.getElementById('packagesGrid');
        grid.innerHTML = packages.map(p => `
            <div class="package-card ${p.featured ? 'featured' : ''}">
                <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                        <h4 style="font-size:20px;margin:0;">${p.name}</h4>
                        ${p.featured ? '<span class="status-badge badge-active">Popüler</span>' : '<span class="status-badge badge-info">Aktif</span>'}
                    </div>
                    <div class="package-price">${p.price} <span>${p.period}</span></div>
                    <small style="color:var(--text-muted);">${p.activeMembers} aktif üye kullanıyor</small>
                    <ul class="package-features">
                        ${p.features.map(f => `<li><i class="fa fa-check"></i> ${f}</li>`).join('')}
                    </ul>
                </div>
                <button class="btn-admin btn-outline-admin" style="width:100%;justify-content:center;" onclick="window.demoPackageEdit('${p.name}')">
                    <i class="fa fa-pencil"></i> Paketi Düzenle (Görsel)
                </button>
            </div>
        `).join('');
    }

    function renderAnnouncements() {
        const tbody = document.getElementById('announcementsTableBody');
        tbody.innerHTML = announcements.map(a => `
            <tr>
                <td>
                    <strong style="color:#fff;display:block;">${a.title}</strong>
                    <small style="color:var(--text-muted);">${a.desc}</small>
                </td>
                <td><span class="status-badge badge-info">${a.category}</span></td>
                <td>${a.date}</td>
                <td>${a.published ? '<span class="status-badge badge-active">Yayında</span>' : '<span class="status-badge badge-warning">Taslak</span>'}</td>
                <td>
                    <div style="display:flex;gap:6px;">
                        <button class="action-icon-btn success" title="Yayın Durumu" onclick="window.toggleAnnouncement(${a.id})"><i class="fa fa-eye"></i></button>
                        <button class="action-icon-btn danger" title="Sil" onclick="window.deleteAnnouncement(${a.id})"><i class="fa fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    function renderMessages() {
        const list = document.getElementById('messagesList');
        if (!messages.length) {
            list.innerHTML = '<div style="padding:30px;text-align:center;color:var(--text-muted);">Gelen kutusu boş.</div>';
            return;
        }
        list.innerHTML = messages.map(m => `
            <div class="message-item ${m.unread ? 'unread' : ''}">
                <div>
                    <div style="display:flex;align-items:center;gap:10px;margin-bottom:4px;">
                        <strong style="color:#fff;font-size:15px;">${m.sender}</strong>
                        <small style="color:var(--text-muted);">&lt;${m.email}&gt;</small>
                        ${m.unread ? '<span class="status-badge badge-active" style="font-size:10px;padding:2px 8px;">Yeni</span>' : ''}
                    </div>
                    <div style="color:var(--primary-color);font-weight:700;font-size:13px;margin-bottom:4px;">${m.subject}</div>
                    <p style="color:var(--text-light);font-size:13.5px;margin:0;">${m.body}</p>
                </div>
                <div style="text-align:right;flex-shrink:0;">
                    <small style="display:block;color:var(--text-muted);margin-bottom:8px;">${m.date}</small>
                    <div style="display:flex;gap:6px;justify-content:flex-end;">
                        ${m.unread ? `<button class="action-icon-btn success" title="Okundu İşaretle" onclick="window.markMessageRead(${m.id})"><i class="fa fa-check"></i></button>` : ''}
                        <button class="action-icon-btn danger" title="Sil" onclick="window.deleteMessage(${m.id})"><i class="fa fa-trash"></i></button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // --- Global Görsel Aksiyonlar ---
    window.toggleMemberStatus = function (id) {
        const m = members.find(x => x.id === id);
        if (!m) return;
        const order = ['Aktif', 'Süresi Yaklaşıyor', 'Pasif'];
        m.status = order[(order.indexOf(m.status) + 1) % order.length];
        renderMembers();
        renderKPIs();
        showToast(`${m.name} durumu "${m.status}" olarak güncellendi.`);
    };

    window.deleteMember = function (id) {
        const m = members.find(x => x.id === id);
        members = members.filter(x => x.id !== id);
        renderMembers();
        renderKPIs();
        showToast(`${m ? m.name : 'Üye'} listeden kaldırıldı.`, 'info');
    };

    window.toggleTrainerStatus = function (id) {
        const t = trainers.find(x => x.id === id);
        if (!t) return;
        t.status = t.status === 'Aktif' ? 'İzinli' : 'Aktif';
        renderTrainers();
        renderKPIs();
        showToast(`${t.name} durumu "${t.status}" yapıldı.`);
    };

    window.deleteTrainer = function (id) {
        trainers = trainers.filter(x => x.id !== id);
        renderTrainers();
        renderKPIs();
        showToast('Eğitmen kartı kaldırıldı.', 'info');
    };

    window.deleteClass = function (id) {
        classesList = classesList.filter(x => x.id !== id);
        renderClasses();
        renderKPIs();
        showToast('Ders programdan kaldırıldı.', 'info');
    };

    window.demoPackageEdit = function (name) {
        showToast(`"${name}" paketi demo modunda seçildi.`, 'info');
    };

    window.toggleAnnouncement = function (id) {
        const a = announcements.find(x => x.id === id);
        if (!a) return;
        a.published = !a.published;
        renderAnnouncements();
        showToast(a.published ? 'Duyuru yayına alındı.' : 'Duyuru taslağa çekildi.');
    };

    window.deleteAnnouncement = function (id) {
        announcements = announcements.filter(x => x.id !== id);
        renderAnnouncements();
        showToast('Duyuru silindi.', 'info');
    };

    window.markMessageRead = function (id) {
        const m = messages.find(x => x.id === id);
        if (m) m.unread = false;
        renderMessages();
        renderKPIs();
        showToast('Mesaj okundu olarak işaretlendi.');
    };

    window.deleteMessage = function (id) {
        messages = messages.filter(x => x.id !== id);
        renderMessages();
        renderKPIs();
        showToast('Mesaj silindi.', 'info');
    };

    // --- Modal Yönetimi ---
    function openModal(id) {
        document.getElementById(id).classList.add('open');
    }

    function closeAllModals() {
        document.querySelectorAll('.admin-modal-backdrop').forEach(m => m.classList.remove('open'));
    }

    // --- Chart.js Grafikleri ---
    let revenueChart, packageChart;

    function initCharts() {
        if (typeof Chart === 'undefined') return;
        const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#e50914';

        const revCtx = document.getElementById('revenueChart').getContext('2d');
        revenueChart = new Chart(revCtx, {
            type: 'line',
            data: {
                labels: ['Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
                datasets: [{
                    label: 'Aylık Gelir (Bin ₺)',
                    data: [285, 310, 342, 368, 395, 428],
                    borderColor: primary,
                    backgroundColor: 'rgba(229, 9, 20, 0.16)',
                    borderWidth: 3,
                    pointBackgroundColor: '#ffffff',
                    pointBorderColor: primary,
                    pointRadius: 4,
                    fill: true,
                    tension: 0.35
                }, {
                    label: 'Yeni Üye Kaydı',
                    data: [64, 72, 88, 95, 110, 128],
                    borderColor: '#06b6d4',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    pointRadius: 3,
                    tension: 0.35
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { labels: { color: '#c4c4c4', font: { family: 'Muli' } } }
                },
                scales: {
                    x: { ticks: { color: '#9a9a9a' }, grid: { color: 'rgba(255,255,255,0.05)' } },
                    y: { ticks: { color: '#9a9a9a' }, grid: { color: 'rgba(255,255,255,0.05)' } }
                }
            }
        });

        const pkgCtx = document.getElementById('packageChart').getContext('2d');
        packageChart = new Chart(pkgCtx, {
            type: 'doughnut',
            data: {
                labels: ['VIP Gold', 'Crossfit', 'Pilates & Yoga', 'Personal Training'],
                datasets: [{
                    data: [48, 22, 19, 11],
                    backgroundColor: [primary, '#f59e0b', '#06b6d4', '#22c55e'],
                    borderColor: '#181818',
                    borderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '66%',
                plugins: {
                    legend: { position: 'bottom', labels: { color: '#c4c4c4', padding: 14, font: { family: 'Muli' } } }
                }
            }
        });
    }

    function updateChartThemeColor(hex) {
        if (revenueChart) {
            revenueChart.data.datasets[0].borderColor = hex;
            revenueChart.data.datasets[0].pointBorderColor = hex;
            revenueChart.update();
        }
        if (packageChart) {
            packageChart.data.datasets[0].backgroundColor[0] = hex;
            packageChart.update();
        }
    }

    // --- Event Listeners ---
    document.addEventListener('DOMContentLoaded', function () {
        // Sidebar navigation
        document.querySelectorAll('.nav-item-btn[data-section]').forEach(btn => {
            btn.addEventListener('click', () => switchSection(btn.dataset.section));
        });

        // Mobile sidebar toggle
        document.getElementById('mobileSidebarToggle').addEventListener('click', () => {
            document.getElementById('adminSidebar').classList.add('open');
            document.getElementById('sidebarOverlay').classList.add('open');
        });
        document.getElementById('sidebarOverlay').addEventListener('click', closeSidebar);

        // Quick action buttons
        document.getElementById('btnOpenAddMember').addEventListener('click', () => openModal('modalAddMember'));
        document.getElementById('btnQuickAddMember').addEventListener('click', () => openModal('modalAddMember'));
        document.getElementById('btnOpenAddClass').addEventListener('click', () => openModal('modalAddClass'));
        document.getElementById('btnOpenAddAnnouncement').addEventListener('click', () => openModal('modalAddAnnouncement'));

        // Modal close buttons
        document.querySelectorAll('[data-close-modal]').forEach(btn => {
            btn.addEventListener('click', closeAllModals);
        });
        document.querySelectorAll('.admin-modal-backdrop').forEach(bd => {
            bd.addEventListener('click', e => {
                if (e.target === bd) closeAllModals();
            });
        });

        // Filters
        document.getElementById('memberSearchInput').addEventListener('input', renderMembers);
        document.getElementById('memberStatusFilter').addEventListener('change', renderMembers);

        // Global topbar search -> jump to members
        document.getElementById('globalSearchInput').addEventListener('keydown', e => {
            if (e.key === 'Enter') {
                document.getElementById('memberSearchInput').value = e.target.value;
                switchSection('members');
                renderMembers();
            }
        });

        // Form: Yeni Üye Ekle
        document.getElementById('formAddMember').addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('newMemberName').value.trim();
            const email = document.getElementById('newMemberEmail').value.trim();
            const phone = document.getElementById('newMemberPhone').value.trim();
            const pkg = document.getElementById('newMemberPkg').value;
            if (!name) return;

            members.unshift({
                id: Date.now(),
                name,
                email: email || 'uye@fitlife.com',
                phone: phone || '0530 000 00 00',
                pkg,
                endDate: '14.12.2027',
                status: 'Aktif'
            });
            e.target.reset();
            closeAllModals();
            renderMembers();
            renderKPIs();
            showToast(`${name} başarıyla eklendi!`);
        });

        // Form: Yeni Ders Ekle
        document.getElementById('formAddClass').addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('newClassName').value.trim();
            const trainer = document.getElementById('newClassTrainer').value;
            const day = document.getElementById('newClassDay').value.trim();
            const time = document.getElementById('newClassTime').value;
            const capacity = parseInt(document.getElementById('newClassCapacity').value, 10) || 15;
            if (!name) return;

            classesList.unshift({
                id: Date.now(),
                name,
                trainer,
                day: day || 'Hafta İçi',
                time: time || '19:00',
                enrolled: 0,
                capacity,
                hall: 'Ana Stüdyo'
            });
            e.target.reset();
            closeAllModals();
            renderClasses();
            renderKPIs();
            showToast(`"${name}" dersi programa eklendi!`);
        });

        // Form: Yeni Duyuru Ekle
        document.getElementById('formAddAnnouncement').addEventListener('submit', e => {
            e.preventDefault();
            const title = document.getElementById('newAnnTitle').value.trim();
            const category = document.getElementById('newAnnCategory').value;
            const desc = document.getElementById('newAnnDesc').value.trim();
            if (!title) return;

            announcements.unshift({
                id: Date.now(),
                title,
                category,
                date: '14.12.2026',
                published: true,
                desc: desc || 'FitLife yeni duyuru.'
            });
            e.target.reset();
            closeAllModals();
            renderAnnouncements();
            showToast('Yeni duyuru yayınlandı!');
        });

        // Form: Ayarlar Kaydet
        document.getElementById('formSettings').addEventListener('submit', e => {
            e.preventDefault();
            showToast('Salon ayarları görsel olarak kaydedildi!');
        });

        // Tema Rengi Değiştirici
        document.querySelectorAll('.swatch-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.swatch-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const color = btn.dataset.color;
                const hover = btn.dataset.hover;
                document.documentElement.style.setProperty('--primary-color', color);
                document.documentElement.style.setProperty('--primary-hover', hover);
                document.documentElement.style.setProperty('--primary-soft', color + '24');
                document.documentElement.style.setProperty('--primary-glow', color + '55');
                updateChartThemeColor(color);
                showToast(`Tema rengi "${btn.textContent.trim()}" olarak değiştirildi.`);
            });
        });

        // Görsel Çıkış / Giriş Ekranı
        document.getElementById('btnLogoutDemo').addEventListener('click', () => {
            document.getElementById('loginOverlay').classList.add('active');
        });
        document.getElementById('formDemoLogin').addEventListener('submit', e => {
            e.preventDefault();
            document.getElementById('loginOverlay').classList.remove('active');
            showToast('FitLife Admin Paneline hoş geldiniz!');
        });

        // Bildirim ikonu
        document.getElementById('btnNotifications').addEventListener('click', () => {
            switchSection('messages');
            showToast('Okunmamış mesajlara yönlendirildiniz.', 'info');
        });

        // İlk Render
        renderKPIs();
        renderMembers();
        renderTrainers();
        renderClasses();
        renderPackages();
        renderAnnouncements();
        renderMessages();
        initCharts();
    });
})();
