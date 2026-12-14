export default function Contact() {
  return (
    <section className="cta" id="contact">
      <div className="wrap">
        <div className="sec-label" style={{ color: "var(--gold)" }}>
          CONTACT
        </div>
        <h2>파라오의 호캉스, 상담으로 시작하세요</h2>
        <p style={{ opacity: 0.9 }}>상담 전화 · 운영 시간 · 예약 채널</p>
        <div className="btns">
          <a className="p" href="#contact">
            상담 예약
          </a>
          <a className="s" href="#itinerary">
            일정 다시 보기
          </a>
        </div>
      </div>
    </section>
  );
}
