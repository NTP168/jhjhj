/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

export default function App() {
  const progSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll reveal logic
    const reveals = document.querySelectorAll('.reveal');
    const ro = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('on');
          ro.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    
    reveals.forEach(el => ro.observe(el));

    // Progress bars logic
    const progObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        document.querySelectorAll('.prog-fill').forEach(el => {
          const targetWidth = (el as HTMLElement).dataset.w;
          if (targetWidth) {
            setTimeout(() => {
              (el as HTMLElement).style.width = targetWidth + '%';
            }, 200);
          }
        });
        progObs.disconnect();
      }
    }, { threshold: 0.3 });

    if (progSectionRef.current) {
      progObs.observe(progSectionRef.current);
    }

    return () => {
      ro.disconnect();
      progObs.disconnect();
    };
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen">
      {/* ======== NAV ======== */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-logo">Claude <span>Co-work</span></div>
          <a href="#cta" onClick={(e) => handleSmoothScroll(e, '#cta')} className="nav-cta">Tải Miễn Phí →</a>
        </div>
      </nav>

      {/* ======== HERO ======== */}
      <section className="hero">
        <div className="container">
          <div className="reveal">
            <div className="hero-eyebrow">Hướng dẫn 2025 · Tiếng Việt</div>
          </div>
          <h1 className="reveal delay-1">
            Biến Claude thành<br />
            <em>nhân viên AI</em><br />
            làm việc 24/7.
          </h1>
          <p className="hero-sub reveal delay-2">
            Hầu hết mọi người chỉ dùng 10% sức mạnh thực sự của Claude Co-work. 
            Ebook này chỉ cho bạn 90% còn lại — từng bước, miễn phí.
          </p>
          <div className="hero-actions reveal delay-3">
            <a href="#cta" onClick={(e) => handleSmoothScroll(e, '#cta')} className="btn-primary">
              Tải Ebook Miễn Phí
              <span>↓</span>
            </a>
            <a href="#skills" onClick={(e) => handleSmoothScroll(e, '#skills')} className="btn-secondary">
              Xem 7 kỹ năng cốt lõi <span>↓</span>
            </a>
          </div>
          <div className="hero-stats reveal delay-4">
            <div className="hero-stat">
              <span className="n">4</span>
              <span className="l">Siêu Năng Lực</span>
            </div>
            <div className="hero-stat">
              <span className="n">7</span>
              <span className="l">Kỹ Năng Cốt Lõi</span>
            </div>
            <div className="hero-stat">
              <span className="n">8K+</span>
              <span className="l">App Tích Hợp</span>
            </div>
          </div>
        </div>
      </section>

      {/* ======== PROBLEM / SOLUTION ======== */}
      <section className="problem-solution">
        <div className="container">
          <div className="section-label reveal">Vấn Đề & Giải Pháp</div>
          <h2 className="reveal">Bạn đang dùng Claude sai cách.</h2>
          <p className="reveal" style={{ maxWidth: '540px', margin: '12px 0 40px' }}>Và không phải lỗi của bạn — không ai chỉ cho bạn biết 4 thứ này tồn tại.</p>

          <div className="ps-grid">
            <div className="ps-card reveal delay-1">
              <h3>😔 Người dùng bình thường</h3>
              <ul className="ps-list">
                <li><span className="ps-icon bad">✕</span>Claude không biết bạn là ai</li>
                <li><span className="ps-icon bad">✕</span>Phải giải thích lại mọi thứ mỗi lần</li>
                <li><span className="ps-icon bad">✕</span>Không có lệnh tùy chỉnh</li>
                <li><span className="ps-icon bad">✕</span>Chỉ hoạt động khi bạn có mặt</li>
                <li><span className="ps-icon bad">✕</span>Ứng dụng sống trong thế giới khác</li>
                <li><span className="ps-icon bad">✕</span>Bắt đầu lại từ đầu mỗi ngày</li>
              </ul>
            </div>
            <div className="ps-card reveal delay-2" style={{ borderColor: 'var(--gold-line)' }}>
              <h3>⚡ Người dùng nâng cao</h3>
              <ul className="ps-list">
                <li><span className="ps-icon good">✓</span>Claude tự biết doanh nghiệp của bạn</li>
                <li><span className="ps-icon good">✓</span>Nhớ chính xác nơi bạn dừng lại</li>
                <li><span className="ps-icon good">✓</span>Lệnh tùy chỉnh cho mọi công việc</li>
                <li><span className="ps-icon good">✓</span>Chạy tác vụ trong khi bạn ngủ</li>
                <li><span className="ps-icon good">✓</span>Kết nối với 8,000+ ứng dụng</li>
                <li><span className="ps-icon good">✓</span>Ngày càng thông minh hơn</li>
              </ul>
            </div>
          </div>

          {/* Progress bars */}
          <div 
            ref={progSectionRef}
            style={{ background: 'var(--bg)', border: '1px solid var(--line)', borderRadius: 'var(--r-lg)', padding: '32px', marginTop: '32px', boxShadow: 'var(--shadow-sm)' }} 
            className="reveal delay-3" 
            id="prog-section"
          >
            <p style={{ fontSize: '13px', fontFamily: "'DM Mono', monospace", letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '28px' }}>Mức Độ Khai Thác Co-work</p>
            <div className="prog-row">
              <div className="prog-head"><span>Chỉ chat cơ bản</span><span>10%</span></div>
              <div className="prog-bg"><div className="prog-fill" data-w="10" style={{ background: '#FECACA' }}></div></div>
            </div>
            <div className="prog-row">
              <div className="prog-head"><span>Claude MD + Skills</span><span>40%</span></div>
              <div className="prog-bg"><div className="prog-fill" data-w="40" style={{ background: 'var(--gold-2)' }}></div></div>
            </div>
            <div className="prog-row">
              <div className="prog-head"><span>+ Connectors</span><span>70%</span></div>
              <div className="prog-bg"><div className="prog-fill" data-w="70" style={{ background: 'var(--blue)' }}></div></div>
            </div>
            <div className="prog-row">
              <div className="prog-head"><span>Hệ thống hoàn chỉnh</span><span>100%</span></div>
              <div className="prog-bg"><div className="prog-fill" data-w="100" style={{ background: 'linear-gradient(90deg, var(--gold), var(--teal))' }}></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* ======== QUOTE ======== */}
      <section className="quote-section">
        <div className="quote-inner">
          <p className="quote-text">"Hãy nghĩ về điều này như thuê một nhân viên mà bạn chỉ phải đào tạo một lần. Thiết lập xong — nó hoạt động mãi mãi."</p>
          <p className="quote-author">— Nguyên tắc cốt lõi của Claude Co-work</p>
        </div>
      </section>

      {/* ======== 4 SUPERPOWERS ======== */}
      <section className="powers-section">
        <div className="container">
          <div className="section-label reveal">4 Siêu Năng Lực</div>
          <h2 className="reveal">Những thứ 90% người dùng<br />chưa bao giờ chạm đến.</h2>
          <p className="reveal" style={{ maxWidth: '500px', marginTop: '12px', color: 'var(--muted)' }}>Bốn thứ này cộng lại tạo thành một nhân viên AI hoàn chỉnh.</p>

          <div className="powers-grid">
            <div className="power-card reveal delay-1">
              <div className="power-num">01</div>
              <div className="power-icon">📄</div>
              <h3>Tệp Claude MD</h3>
              <p>Tệp nhận dạng — Claude đọc mỗi lần trước khi làm bất cứ điều gì. Biết bạn là ai, doanh nghiệp, giọng điệu, quy tắc.</p>
            </div>
            <div className="power-card reveal delay-2">
              <div className="power-num">02</div>
              <div className="power-icon">⚡</div>
              <h3>Kỹ Năng (Skills)</h3>
              <p>Dạy một lần, nhớ mãi mãi. Một từ khóa kích hoạt toàn bộ quy trình — như ứng dụng cho AI của bạn.</p>
            </div>
            <div className="power-card reveal delay-3">
              <div className="power-num">03</div>
              <div className="power-icon">🔗</div>
              <h3>Trình Kết Nối</h3>
              <p>Cho Claude chìa khóa văn phòng. Đọc email, xem lịch, truy cập Drive, đăng Slack — tự động hoàn toàn.</p>
            </div>
            <div className="power-card reveal delay-4">
              <div className="power-num">04</div>
              <div className="power-icon">⏰</div>
              <h3>Tác Vụ Theo Lịch</h3>
              <p>Tất cả chạy tự động. Không cần gõ gì. Claude làm việc kể cả khi bạn đang ngủ — 24/7.</p>
            </div>
          </div>

          {/* Process flow */}
          <div className="process-steps reveal" style={{ marginTop: '40px' }}>
            <div className="process-step">
              <div className="step-num-big">01</div>
              <div className="step-icon">📂</div>
              <h4>Tạo Thư Mục</h4>
              <p>Trỏ Co-work đến thư mục dự án trên máy tính của bạn</p>
            </div>
            <div className="process-step">
              <div className="step-num-big">02</div>
              <div className="step-icon">📄</div>
              <h4>Claude MD</h4>
              <p>Trả lời 6 câu hỏi về bạn và doanh nghiệp</p>
            </div>
            <div className="process-step">
              <div className="step-num-big">03</div>
              <div className="step-icon">⚡</div>
              <h4>Tải Skills</h4>
              <p>Upload các kỹ năng cần thiết — 30 giây mỗi kỹ năng</p>
            </div>
            <div className="process-step">
              <div className="step-num-big">🚀</div>
              <div className="step-icon">🤖</div>
              <h4>AI 24/7</h4>
              <p>Nhân viên AI hoạt động không ngừng không cần bạn</p>
            </div>
          </div>
        </div>
      </section>

      {/* ======== 7 SKILLS ======== */}
      <section className="skills-section" id="skills">
        <div className="container">
          <div className="section-label reveal">7 Kỹ Năng Cốt Lõi</div>
          <h2 className="reveal">Những kỹ năng tôi không thể<br />sống thiếu mỗi ngày.</h2>
          <p className="reveal" style={{ maxWidth: '520px', marginTop: '12px', color: 'var(--muted)' }}>Mỗi kỹ năng tiết kiệm từ 30 phút đến 3 giờ. Tất cả đều miễn phí.</p>

          <div className="skill-list">
            <div className="skill-item reveal">
              <div className="skill-num">01</div>
              <div className="skill-info">
                <h4>☀️ Tin Tức Buổi Sáng</h4>
                <p>Một lệnh: quét lịch, tổng hợp email, lấy tin tức AI, tạo dashboard HTML. Không cần mở 5 ứng dụng.</p>
              </div>
              <span className="skill-tag">morning</span>
            </div>
            <div className="skill-item reveal delay-1">
              <div className="skill-num">02</div>
              <div className="skill-info">
                <h4>🔍 Trợ Lý Nghiên Cứu</h4>
                <p>Nhập chủ đề → nhận tài liệu hoàn chỉnh với tóm tắt, nguồn dẫn chứng, dữ liệu. Tiết kiệm 30–60 phút.</p>
              </div>
              <span className="skill-tag">research</span>
            </div>
            <div className="skill-item reveal delay-2">
              <div className="skill-num">03</div>
              <div className="skill-info">
                <h4>📝 Ghi Chú Cuộc Họp</h4>
                <p>Dán transcript → nhận tóm tắt sạch, hành động cụ thể, thời hạn. Cuộc họp 1 giờ = 10 bước rõ ràng.</p>
              </div>
              <span className="skill-tag">go meetings</span>
            </div>
            <div className="skill-item reveal delay-1">
              <div className="skill-num">04</div>
              <div className="skill-info">
                <h4>📊 Tạo Bộ Trình Chiếu</h4>
                <p>Từ một câu → bộ trình chiếu HTML đẹp với animation. Tiết kiệm trung bình 3 giờ mỗi presentation.</p>
              </div>
              <span className="skill-tag">slides</span>
            </div>
            <div className="skill-item reveal delay-2">
              <div className="skill-num">05</div>
              <div className="skill-info">
                <h4>🎨 Giải Thích Trực Quan</h4>
                <p>Mô tả khái niệm phức tạp → trang web tương tác với diagram, animation. Kiến trúc hệ thống, quy trình…</p>
              </div>
              <span className="skill-tag">visualize</span>
            </div>
            <div className="skill-item reveal delay-1">
              <div className="skill-num">06</div>
              <div className="skill-info">
                <h4>📐 Tạo Sơ Đồ</h4>
                <p>Mô tả → tệp Excalidraw (JSON) chuyên nghiệp, import ngay lập tức. Không cần vẽ tay.</p>
              </div>
              <span className="skill-tag">diagram</span>
            </div>
            <div className="skill-item reveal delay-2">
              <div className="skill-num">07</div>
              <div className="skill-info">
                <h4>🛠️ Tạo Kỹ Năng Mới</h4>
                <p>Kỹ năng để tạo kỹ năng! Kể chuyện về quy trình lặp lại → Claude đóng gói tự động. Phù hợp mọi ngành nghề.</p>
              </div>
              <span className="skill-tag">create skill</span>
            </div>
          </div>

          <div className="callout gold reveal" style={{ marginTop: '32px' }}>
            <span className="callout-icon">🎁</span>
            <div>
              <h5>Tải Tất Cả Miễn Phí</h5>
              <p>Tải file .zip về → Co-work → Customize → Skills → Upload → kéo thả vào. Xong trong 30 giây. Mỗi kỹ năng.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ======== CONNECTORS ======== */}
      <section className="connectors-section">
        <div className="container">
          <div className="section-label reveal">Trình Kết Nối</div>
          <h2 className="reveal">Kết nối với mọi ứng dụng<br />bạn đang dùng.</h2>
          <p className="reveal" style={{ maxWidth: '480px', marginTop: '12px', color: 'var(--muted)' }}>38+ tích hợp sẵn. Không có ứng dụng bạn cần? Zapier MCP giải quyết — 8,000+ ứng dụng.</p>

          <div className="app-grid reveal">
            <div className="app-item"><span className="emoji">📧</span><span className="name">Gmail</span></div>
            <div className="app-item"><span className="emoji">📅</span><span className="name">Calendar</span></div>
            <div className="app-item"><span className="emoji">📁</span><span className="name">Drive</span></div>
            <div className="app-item"><span className="emoji">💬</span><span className="name">Slack</span></div>
            <div className="app-item"><span className="emoji">📝</span><span className="name">Notion</span></div>
            <div className="app-item"><span className="emoji">🎨</span><span className="name">Canva</span></div>
            <div className="app-item"><span className="emoji">💻</span><span className="name">GitHub</span></div>
            <div className="app-item"><span className="emoji">📊</span><span className="name">HubSpot</span></div>
            <div className="app-item"><span className="emoji">✅</span><span className="name">Asana</span></div>
            <div className="app-item"><span className="emoji">🌐</span><span className="name">Chrome</span></div>
          </div>

          <div className="zapier-banner reveal delay-1">
            <span className="zap-icon">⚡</span>
            <div>
              <h4>Zapier MCP — Hack Mạnh Nhất</h4>
              <p>Vào zapier.com/mcp → tạo server → chọn ứng dụng → dán URL vào Co-work. Truy cập 8,000+ ứng dụng và 30,000+ hành động.</p>
            </div>
            <span className="zap-badge">Miễn Phí</span>
          </div>
        </div>
      </section>

      {/* ======== SCHEDULED TASKS ======== */}
      <section className="schedule-section">
        <div className="container">
          <div className="section-label reveal">Tác Vụ Tự Động</div>
          <h2 className="reveal">Claude làm việc trong khi<br />bạn ngủ.</h2>
          <p className="reveal" style={{ maxWidth: '500px', marginTop: '12px', color: 'var(--muted)' }}>Skills + Connectors + Scheduled Tasks = AI employee hoàn toàn tự động. Thiết lập một lần, chạy mãi mãi.</p>

          <div className="schedule-grid">
            <div className="sched-card reveal delay-1">
              <div className="sched-time">07:00</div>
              <h4>🌅 Tin Tức Buổi Sáng</h4>
              <p>Tự động quét lịch, email, tin AI → tạo dashboard → gửi link qua Slack. Bạn thức dậy đã có tất cả.</p>
            </div>
            <div className="sched-card reveal delay-2">
              <div className="sched-time">18:00</div>
              <h4>📋 Tóm Tắt Cuối Ngày</h4>
              <p>Liệt kê mọi thứ Co-work đã làm, việc chưa xong, 3 ưu tiên cho ngày mai.</p>
            </div>
            <div className="sched-card reveal delay-3">
              <div className="sched-time">MON</div>
              <h4>📊 Báo Cáo Tuần</h4>
              <p>Thống kê hoạt động, phân tích đối thủ, theo dõi hóa đơn — hoàn toàn tự động mỗi thứ Hai.</p>
            </div>
          </div>

          {/* System diagram */}
          <div className="diagram-box reveal">
            <p className="diagram-label">Luồng Hệ Thống Hoàn Chỉnh</p>
            <svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: '760px', display: 'block', margin: '0 auto' }}>
              {/* Input boxes */}
              <rect x="10" y="30" width="100" height="44" rx="8" fill="#EEF3FF" stroke="#BFDBFE" strokeWidth="1.5"/>
              <text x="60" y="50" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="11" fill="#1B4FD8">📧 Gmail</text>
              <text x="60" y="65" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10" fill="#6B7280">Email</text>

              <rect x="10" y="88" width="100" height="44" rx="8" fill="#EEF3FF" stroke="#BFDBFE" strokeWidth="1.5"/>
              <text x="60" y="108" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="11" fill="#1B4FD8">📅 Lịch</text>
              <text x="60" y="123" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10" fill="#6B7280">Calendar</text>

              <rect x="10" y="146" width="100" height="44" rx="8" fill="#EEF3FF" stroke="#BFDBFE" strokeWidth="1.5"/>
              <text x="60" y="166" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="11" fill="#1B4FD8">📁 Drive</text>
              <text x="60" y="181" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10" fill="#6B7280">Files</text>

              {/* Arrow */}
              <line x1="110" y1="52" x2="150" y2="100" stroke="#BFDBFE" strokeWidth="1.5" strokeDasharray="4 4"/>
              <line x1="110" y1="110" x2="150" y2="110" stroke="#BFDBFE" strokeWidth="1.5" strokeDasharray="4 4"/>
              <line x1="110" y1="168" x2="150" y2="120" stroke="#BFDBFE" strokeWidth="1.5" strokeDasharray="4 4"/>

              {/* Center Claude box */}
              <rect x="150" y="68" width="200" height="84" rx="12" fill="#FDF8EE" stroke="#E8C96A" strokeWidth="2"/>
              <text x="250" y="96" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="15" fill="#B8860B" fontWeight="700">⚙️ Claude Co-work</text>
              <text x="250" y="114" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10" fill="#A8A69E">Claude MD + Skills</text>
              <text x="250" y="130" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10" fill="#A8A69E">Scheduled Tasks 24/7</text>

              {/* Arrow right */}
              <line x1="350" y1="110" x2="390" y2="110" stroke="#E8C96A" strokeWidth="2"/>
              <polygon points="390,105 400,110 390,115" fill="#E8C96A"/>

              {/* Skills box (top right) */}
              <rect x="400" y="18" width="120" height="44" rx="8" fill="#FDF8EE" stroke="#E8C96A" strokeWidth="1.5"/>
              <text x="460" y="38" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="11" fill="#B8860B">⚡ Skills</text>
              <text x="460" y="53" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10" fill="#A8A69E">7 kỹ năng</text>
              <line x1="460" y1="62" x2="460" y2="88" stroke="#E8C96A" strokeWidth="1" strokeDasharray="3 4"/>

              {/* Outputs */}
              <rect x="540" y="30" width="110" height="40" rx="8" fill="#EAF5EE" stroke="#BBF7D0" strokeWidth="1.5"/>
              <text x="595" y="55" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="11" fill="#1A7A3F">📊 Dashboard</text>

              <rect x="540" y="86" width="110" height="40" rx="8" fill="#EAF5EE" stroke="#BBF7D0" strokeWidth="1.5"/>
              <text x="595" y="111" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="11" fill="#1A7A3F">💬 Slack DM</text>

              <rect x="540" y="142" width="110" height="40" rx="8" fill="#EAF5EE" stroke="#BBF7D0" strokeWidth="1.5"/>
              <text x="595" y="167" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="11" fill="#1A7A3F">📄 Báo Cáo</text>

              <line x1="400" y1="90" x2="540" y2="50" stroke="#BBF7D0" strokeWidth="1.5" strokeDasharray="4 4"/>
              <line x1="400" y1="110" x2="540" y2="106" stroke="#BBF7D0" strokeWidth="1.5" strokeDasharray="4 4"/>
              <line x1="400" y1="130" x2="540" y2="162" stroke="#BBF7D0" strokeWidth="1.5" strokeDasharray="4 4"/>

              {/* Auto label */}
              <rect x="640" y="86" width="110" height="40" rx="20" fill="var(--ink)" />
              <text x="695" y="111" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="10" fill="#fff" fontWeight="500">AUTO 24/7 ✓</text>
            </svg>
          </div>
        </div>
      </section>

      {/* ======== COMPARISON TABLE ======== */}
      <section className="compare-section">
        <div className="container">
          <div className="section-label reveal">Co-work vs Code</div>
          <h2 className="reveal">Dùng cái nào?<br />Hướng dẫn đơn giản nhất.</h2>

          <div className="compare-wrap reveal">
            <table className="comp-table">
              <thead>
                <tr>
                  <th>Tiêu Chí</th>
                  <th>Claude Code</th>
                  <th>Claude Co-work ★</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Giao diện</td>
                  <td>Terminal, gõ lệnh</td>
                  <td><span className="check">✓</span> Visual, nhấp chuột</td>
                </tr>
                <tr>
                  <td>Dành cho</td>
                  <td>Chủ yếu developer</td>
                  <td><span className="check">✓</span> Mọi người</td>
                </tr>
                <tr>
                  <td>Kỹ thuật cần</td>
                  <td>Biết CLI / IDE</td>
                  <td><span className="check">✓</span> Không cần</td>
                </tr>
                <tr>
                  <td>Làm việc với</td>
                  <td>Code, codebase</td>
                  <td><span className="check">✓</span> Tệp, email, lịch, apps</td>
                </tr>
                <tr>
                  <td>Tự động hóa</td>
                  <td>Cần cấu hình thêm</td>
                  <td><span className="check">✓</span> Scheduled Tasks sẵn</td>
                </tr>
                <tr>
                  <td>Phù hợp nhất</td>
                  <td>Viết & deploy code</td>
                  <td><span className="check">✓</span> Tự động hóa công việc</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="callout info reveal">
            <span className="callout-icon">💡</span>
            <div>
              <h5>Lời khuyên</h5>
              <p>Hầu hết mọi người nên bắt đầu với Co-work. Nếu bạn quen với Cursor hoặc VS Code, hãy thử Claude Code thêm. Chúng không loại trừ nhau.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ======== CTA ======== */}
      <section className="cta-section" id="cta">
        <div className="cta-inner">
          <p className="cta-eyebrow reveal">Miễn Phí · Bắt Đầu Ngay</p>
          <h2 className="cta-title reveal delay-1">
            Sẵn sàng có<br />nhân viên AI<br />
            <em style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: 'var(--gold)' }}>làm việc 24/7?</em>
          </h2>
          <p className="cta-sub reveal delay-2">
            Tải Ebook miễn phí, thiết lập hệ thống trong 30 phút, và bắt đầu tiết kiệm hàng giờ mỗi ngày ngay hôm nay.
          </p>
          <div className="cta-buttons reveal delay-3">
            <a href="#" className="btn-primary" style={{ fontSize: '17px', padding: '17px 36px' }}>
              Tải Ebook Miễn Phí ↓
            </a>
          </div>
          <p className="cta-note reveal delay-4">✦ Bao gồm 7 kỹ năng · File Claude MD mẫu · Hướng dẫn từng bước</p>
        </div>
      </section>

      {/* ======== FOOTER ======== */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">Claude <span>Co-work</span> · Ebook</div>
          <div className="footer-note">Hướng Dẫn Toàn Diện 2025 · Tiếng Việt</div>
        </div>
      </footer>
    </div>
  );
}
