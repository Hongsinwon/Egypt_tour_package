const KPIS = [
  ["여행 기간", "9박 12일"],
  ["출발", "3월 중순 일요일"],
  ["방문 도시", "5개 도시"],
  ["출발 인원", "최소 16명"],
];

export default function Hero() {
  return (
    <>
      <section className="hero" style={{ padding: 0 }}>
        <div className="wrap">
          <div className="badges">
            <span className="g">9박 12일</span>
            <span>나일강 크루즈 3박</span>
            <span>올인클루시브 리조트 2박</span>
            <span>한국인 인솔자 동행</span>
          </div>
          <div className="eyebrow">EGYPT · DUBAI</div>
          <h1>파라오의 호캉스 이집트 9박 12일</h1>
          <p className="route">
            <b>인천</b> → 두바이 → <b>카이로</b> → <b>아스완</b> → 나일강 크루즈 →{" "}
            <b>룩소르</b> → <b>후르가다</b> → 카이로 → 두바이 → 인천
          </p>
          <p className="sub">
            피라미드와 고대 신전을 보고, 나일강 위에서 자고, 홍해 리조트에서 쉬는
            일정입니다.
            <br />
            관광·체험·휴양을 한 번의 여행에 담았습니다.
          </p>
        </div>
      </section>

      <div className="wrap">
        <div className="kpis">
          {KPIS.map(([label, value]) => (
            <div className="kpi" key={label}>
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
          <div className="kpi price">
            <small>1인 판매가</small>
            <strong>₩5,940,000</strong>
          </div>
        </div>
      </div>
    </>
  );
}
