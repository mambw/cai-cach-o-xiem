/* interactive.js — Điều khiển Trò chơi Khởi động (mở ảnh thật Quốc kì Voi Trắng), Luyện tập, Vận dụng & Fullscreen dock */
(function () {
  'use strict';

  /* ==================== 0. ẨN DOCK KHI FULLSCREEN ==================== */
  function syncFullscreen() {
    const isFs = Boolean(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      (window.innerHeight >= screen.height - 2 && window.innerWidth >= screen.width - 2)
    );
    document.body.classList.toggle('is-fullscreen', isFs);
  }
  document.addEventListener('fullscreenchange', syncFullscreen);
  document.addEventListener('webkitfullscreenchange', syncFullscreen);
  window.addEventListener('resize', syncFullscreen);
  syncFullscreen();

  /* ==================== 1. TRÒ CHƠI KHỞI ĐỘNG (Slide 4) ==================== */
  const WARMUP_QS = [
    {
      q: 'Quốc gia nào ở Đông Nam Á là nước DUY NHẤT không trở thành thuộc địa của thực dân phương Tây vào thế kỉ XIX?',
      opts: ['Miến Điện', 'Vương quốc Xiêm', 'Campuchia', 'Mã Lai'],
      ans: 1,
      explain: 'Chính xác! Vương quốc Xiêm (Thái Lan ngày nay) đã giữ được nền độc lập tương đối.',
    },
    {
      q: 'Vua Xiêm đã áp dụng cách làm nào để thoát khỏi nguy cơ bị thực dân Anh và Pháp xâm lược?',
      opts: ['Đóng cửa tự cô lập', 'Tiến hành cải cách toàn diện', 'Cầu viện quân sự từ bên ngoài', 'Bỏ qua phát triển kinh tế'],
      ans: 1,
      explain: 'Tuyệt vời! Các vua Xiêm đã chủ động cải cách từ trên xuống trên mọi lĩnh vực.',
    },
    {
      q: 'Hai vị vua tiêu biểu lãnh đạo công cuộc cải cách ở Vương quốc Xiêm là ai?',
      opts: ['Rama I và Rama II', 'Rama IV (Mongkut) và Rama V (Chulalongkorn)', 'Rama III và Rama VI', 'Rama VII và Rama VIII'],
      ans: 1,
      explain: 'Xuất sắc! Mở cửa từ Rama IV (1851) và phát triển mạnh dưới thời Rama V (1868–1910).',
    },
  ];

  function initWarmup() {
    const root = document.getElementById('warmup-game');
    if (!root) return;
    let cur = 0;
    const solved = [false, false, false];

    const qNum = root.querySelector('#wu-num');
    const qText = root.querySelector('#wu-q');
    const optsEl = root.querySelector('#wu-opts');
    const fbEl = root.querySelector('#wu-fb');
    const nextBtn = root.querySelector('#wu-next');
    const statusEl = root.querySelector('#wu-status');

    function render() {
      const item = WARMUP_QS[cur];
      qNum.textContent = `CÂU HỎI ${cur + 1} / ${WARMUP_QS.length}`;
      statusEl.textContent = `Đã mở: ${solved.filter(Boolean).length}/3 mảnh ghép`;
      qText.textContent = item.q;
      optsEl.innerHTML = '';
      ['A', 'B', 'C', 'D'].forEach((k, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'opt-btn';
        if (solved[cur] && idx === item.ans) btn.classList.add('is-correct');
        btn.innerHTML = `<span class="opt-key">${k}</span><span>${item.opts[idx]}</span>`;
        btn.addEventListener('click', () => {
          if (idx === item.ans) {
            solved[cur] = true;
            btn.classList.add('is-correct');
            const piece = document.getElementById(`puzzle-piece-${cur}`);
            if (piece) piece.classList.add('is-open');
            fbEl.className = 'feedback-bar good';
            fbEl.textContent = solved.every(Boolean)
              ? 'Hoan hô! Bức ảnh thật Quốc kì Voi Trắng (1855–1916) của Vương quốc Xiêm đã mở hoàn toàn!'
              : item.explain;
            statusEl.textContent = `Đã mở: ${solved.filter(Boolean).length}/3 mảnh ghép`;
          } else {
            btn.classList.add('is-wrong');
            fbEl.className = 'feedback-bar bad';
            fbEl.textContent = 'Chưa chính xác rồi, hãy suy nghĩ và chọn lại nhé!';
            setTimeout(() => btn.classList.remove('is-wrong'), 450);
          }
        });
        optsEl.appendChild(btn);
      });

      if (solved[cur]) {
        fbEl.className = 'feedback-bar good';
        fbEl.textContent = item.explain;
      } else {
        fbEl.className = 'feedback-bar idle';
        fbEl.textContent = 'Chọn một đáp án đúng để lật mở mảnh ghép che lá Quốc kì thật!';
      }
      nextBtn.textContent = cur < WARMUP_QS.length - 1 ? 'Câu tiếp theo →' : 'Về Câu 1';
    }

    nextBtn.addEventListener('click', () => {
      cur = (cur + 1) % WARMUP_QS.length;
      render();
    });
    render();
  }

  /* ==================== 2. TRÒ CHƠI LUYỆN TẬP (Slide 12) ==================== */
  const PRACTICE_DATA = [
    {
      topic: '1. Bối cảnh lịch sử',
      q: 'Vào thế kỉ XIX, Xiêm đứng trước sự uy hiếp trực tiếp của hai cường quốc thực dân nào?',
      opts: ['Anh (Miến Điện, Mã Lai) và Pháp (Đông Dương)', 'Tây Ban Nha và Bồ Đào Nha', 'Hà Lan và Đức', 'Mĩ và Nhật Bản'],
      ans: 0,
      explain: 'Đúng! Anh chiếm Miến Điện, Mã Lai ở phía tây; Pháp xâm lược Việt Nam, Campuchia, Lào ở phía đông.',
    },
    {
      topic: '2. Kinh tế',
      q: 'Trong cải cách nông nghiệp và giao thông, triều đình Xiêm đã chú trọng thực hiện điều gì?',
      opts: ['Đóng cửa bến cảng không giao thương', 'Khai hoang trồng lúa, mở cửa buôn bán, xây đường sắt & điện tín', 'Cấm tư nhân phát triển công nghiệp', 'Chỉ thu thuế bằng lao dịch'],
      ans: 1,
      explain: 'Chính xác! Kinh tế Xiêm chuyển biến mạnh, thương mại phát triển và từng bước tiếp cận sản xuất hiện đại.',
    },
    {
      topic: '3. Hành chính 1892',
      q: 'Năm 1892, vua Rama V đã cải tổ chính quyền trung ương theo hướng nào?',
      opts: ['Chia nhỏ quyền lực cho các lãnh chúa cát cứ', 'Tổ chức lại bộ máy tập trung thống nhất và lập các bộ chuyên trách', 'Bãi bỏ tòa án và hệ thống pháp luật', 'Giao toàn quyền địa phương cho nước ngoài'],
      ans: 1,
      explain: 'Chuẩn xác! Bộ máy nhà nước được củng cố, tăng cường quyền lực trung ương và hoàn thiện tòa án.',
    },
    {
      topic: '4. Quân sự',
      q: 'Mục tiêu chính của cuộc cải cách quân sự ở Xiêm là gì?',
      opts: ['Xây dựng quân đội hiện đại theo phương Tây để phòng thủ, bảo vệ chủ quyền', 'Giải tán toàn bộ lực lượng vũ trang', 'Chỉ sử dụng vũ khí thô sơ truyền thống', 'Tấn công xâm chiếm châu Âu'],
      ans: 0,
      explain: 'Tuyệt vời! Xiêm tiếp thu huấn luyện, trang bị vũ khí mới, hiện đại hóa quân đội bảo vệ đất nước.',
    },
    {
      topic: '5. Giáo dục & Xã hội',
      q: 'Chính sách xã hội nào tạo bước chuyển biến tiến bộ sâu sắc cho người dân Xiêm?',
      opts: ['Duy trì vĩnh viễn chế độ nô lệ vì nợ', 'Cấm học kiến thức khoa học phương Tây', 'Từng bước xóa bỏ chế độ nô lệ và lao động lệ thuộc, mở trường học', 'Chỉ cho quý tộc được đi học'],
      ans: 2,
      explain: 'Rất tốt! Trình độ dân trí nâng cao, người dân được giải phóng khỏi chế độ nô lệ.',
    },
    {
      topic: '6. Ngoại giao & Ý nghĩa',
      q: 'Điểm đặc sắc nhất trong đường lối ngoại giao của Xiêm để giữ nền độc lập là gì?',
      opts: ['Khéo léo lợi dụng mâu thuẫn Anh – Pháp, chấp nhận một số nhượng bộ để giữ chủ quyền cốt lõi', 'Đối đầu quân sự trực tiếp với cả Anh và Pháp', 'Từ bỏ hoàn toàn mọi hiệp ước quốc tế', 'Sáp nhập vào thuộc địa Đông Dương'],
      ans: 0,
      explain: 'Hoàn hảo! Nhờ ngoại giao mềm dẻo, Xiêm trở thành quốc gia duy nhất ở ĐNA không thành thuộc địa chính thức.',
    },
  ];

  function initPractice() {
    const root = document.getElementById('practice-game');
    if (!root) return;

    let activeIdx = 0;
    let score = 0;
    const solved = new Array(PRACTICE_DATA.length).fill(false);
    let timerId = null;
    let timeLeft = 15;
    let timerOn = false;

    const tiles = Array.from(root.querySelectorAll('.secret-tile'));
    const scoreEl = root.querySelector('#pr-score');
    const progEl = root.querySelector('#pr-progress');
    const topicEl = root.querySelector('#pr-topic');
    const qEl = root.querySelector('#pr-q');
    const optsEl = root.querySelector('#pr-opts');
    const fbEl = root.querySelector('#pr-fb');
    const timerBtn = root.querySelector('#pr-timer-btn');
    const timerDisp = root.querySelector('#pr-timer');
    const resetBtn = root.querySelector('#pr-reset');

    function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
    function startTimer() {
      stopTimer();
      timeLeft = 15;
      timerDisp.textContent = timerOn ? `${timeLeft}s` : 'Tắt';
      if (!timerOn) return;
      timerId = setInterval(() => {
        timeLeft -= 1;
        timerDisp.textContent = `${Math.max(0, timeLeft)}s`;
        if (timeLeft <= 0) {
          stopTimer();
          fbEl.className = 'feedback-bar bad';
          fbEl.textContent = 'Hết 15 giây rồi! Cả lớp cùng chốt nhanh đáp án đúng nhé!';
        }
      }, 1000);
    }

    function updateHeader() {
      scoreEl.textContent = `${score} điểm`;
      progEl.textContent = `${solved.filter(Boolean).length} / 6 ô`;
      tiles.forEach((tile, i) => {
        tile.classList.toggle('is-active', i === activeIdx);
        tile.classList.toggle('is-solved', solved[i]);
        const st = tile.querySelector('.tile-status');
        if (st) st.textContent = solved[i] ? '✓ Đã chinh phục' : 'Chưa mở';
      });
    }

    function renderQuestion() {
      const item = PRACTICE_DATA[activeIdx];
      topicEl.textContent = item.topic;
      qEl.textContent = item.q;
      optsEl.innerHTML = '';
      ['A', 'B', 'C', 'D'].forEach((k, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'opt-btn';
        if (solved[activeIdx] && idx === item.ans) btn.classList.add('is-correct');
        btn.innerHTML = `<span class="opt-key">${k}</span><span>${item.opts[idx]}</span>`;
        btn.addEventListener('click', () => {
          if (idx === item.ans) {
            stopTimer();
            if (!solved[activeIdx]) { solved[activeIdx] = true; score += 10; }
            btn.classList.add('is-correct');
            fbEl.className = 'feedback-bar good';
            fbEl.textContent = solved.every(Boolean)
              ? `HOAN HÔ! Cả lớp đạt trọn ${score} điểm và mở hết 6 ô bí mật!`
              : item.explain;
            updateHeader();
          } else {
            btn.classList.add('is-wrong');
            fbEl.className = 'feedback-bar bad';
            fbEl.textContent = 'Ôi chưa đúng rồi! Hãy chọn đáp án khác nhé.';
            setTimeout(() => btn.classList.remove('is-wrong'), 450);
          }
        });
        optsEl.appendChild(btn);
      });

      if (solved[activeIdx]) {
        fbEl.className = 'feedback-bar good';
        fbEl.textContent = item.explain;
        stopTimer();
      } else {
        fbEl.className = 'feedback-bar idle';
        fbEl.textContent = 'Chọn đáp án đúng để ghi +10 điểm cho ô chủ đề này!';
        startTimer();
      }
      updateHeader();
    }

    tiles.forEach((tile, i) => tile.addEventListener('click', () => { activeIdx = i; renderQuestion(); }));
    timerBtn.addEventListener('click', () => {
      timerOn = !timerOn;
      timerBtn.textContent = timerOn ? 'Tắt đếm giờ' : 'Bật đếm giờ 15s';
      startTimer();
    });
    resetBtn.addEventListener('click', () => { stopTimer(); score = 0; solved.fill(false); activeIdx = 0; renderQuestion(); });
    renderQuestion();
  }

  /* ==================== 3. VẬN DỤNG & THANH ĐIỀU HƯỚNG DOCK ==================== */
  function initHintsAndDock() {
    document.querySelectorAll('.hint-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.getAttribute('data-target'));
        if (!target) return;
        const open = target.classList.toggle('is-open');
        btn.textContent = open ? 'Ẩn gợi ý phân tích' : 'Xem gợi ý phân tích';
      });
    });

    document.querySelectorAll('[data-jump]').forEach((el) => {
      el.addEventListener('click', () => {
        const n = el.getAttribute('data-jump');
        if (n) location.hash = `#/${n}`;
      });
    });

    const dock = document.querySelector('.deck-dock');
    if (!dock) return;
    const total = document.querySelectorAll('.deck > .slide').length;
    const counter = dock.querySelector('#dock-counter');
    const jumpBtns = Array.from(dock.querySelectorAll('[data-jump]'));

    function syncDock() {
      const m = /#\/(\d+)/.exec(location.hash || '');
      const idx = m ? Math.min(total, Math.max(1, parseInt(m[1], 10))) : 1;
      if (counter) counter.textContent = `${String(idx).padStart(2, '0')} / ${total}`;
      jumpBtns.forEach((b) => {
        const target = parseInt(b.getAttribute('data-jump'), 10);
        const rangeEnd = parseInt(b.getAttribute('data-range-end') || target, 10);
        b.classList.toggle('is-current', idx >= target && idx <= rangeEnd);
      });
    }

    const prevBtn = dock.querySelector('#dock-prev');
    const nextBtn = dock.querySelector('#dock-next');
    const fsBtn = dock.querySelector('#dock-fs');
    const ovBtn = dock.querySelector('#dock-ov');
    const spBtn = dock.querySelector('#dock-sp');

    if (prevBtn) prevBtn.addEventListener('click', () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true })));
    if (nextBtn) nextBtn.addEventListener('click', () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })));
    if (fsBtn) fsBtn.addEventListener('click', () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'f', bubbles: true })));
    if (ovBtn) ovBtn.addEventListener('click', () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'o', bubbles: true })));
    if (spBtn) spBtn.addEventListener('click', () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 's', bubbles: true })));

    window.addEventListener('hashchange', syncDock);
    const observer = new MutationObserver(syncDock);
    document.querySelectorAll('.deck > .slide').forEach((s) => observer.observe(s, { attributes: true, attributeFilter: ['class'] }));
    syncDock();
  }

  function initIntroVideo() {
    const slide = document.getElementById('slide-video');
    const video = document.getElementById('intro-video');
    if (!slide || !video) return;

    const syncPlayback = () => {
      if (slide.classList.contains('is-active')) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
        video.currentTime = 0;
      }
    };

    new MutationObserver(syncPlayback).observe(slide, {
      attributes: true,
      attributeFilter: ['class']
    });

    video.addEventListener('click', () => {
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    });

    syncPlayback();
  }

  function initAll() {
    initIntroVideo();
    initWarmup();
    initPractice();
    initHintsAndDock();
  }

  if (document.readyState !== 'loading') initAll();
  else document.addEventListener('DOMContentLoaded', initAll);
})();
