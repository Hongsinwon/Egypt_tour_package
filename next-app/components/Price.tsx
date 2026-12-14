const SUMMARY = [
  ["항공 · 보험", "포함"],
  ["호텔 · 크루즈 · 리조트 9박", "포함"],
  ["전 일정 식사", "포함"],
  ["가이드 · 기사 팁", "포함"],
  ["싱글룸 차액", "별도 문의"],
];

const TBD = <span className="tbd">확정 필요</span>;

const ROWS: [string, React.ReactNode][] = [
  ["출발 기준", "16명 이상"],
  ["객실 기준", "2인 1실"],
  ["적용 환율", "₩1,340 / US$1"],
  ["아동 요금", TBD],
  ["예약금 · 잔금 일정", TBD],
];

export default function Price() {
  return (
    <section id="price" className="cream">
      <div className="wrap">
        <div className="sec-label">PRICE</div>
        <h2>상품 요금</h2>
        <div className="price-wrap">
          <div className="pcard">
            <small>성인 1인 · 2인 1실 기준</small>
            <div className="amt">
              ₩5,940,000<span>/ 1인</span>
            </div>
            <small>최소 16명 출발 · 3월 중순 일요일 출발 기준 · 선택관광 제외</small>
            <ul>
              {SUMMARY.map(([label, value]) => (
                <li key={label}>
                  <span>{label}</span>
                  <b>{value}</b>
                </li>
              ))}
            </ul>
            <a className="btn" href="#contact">
              상담 예약하기
            </a>
          </div>
          <div className="ptable">
            <h3>요금 안내</h3>
            <table>
              <tbody>
                {ROWS.map(([label, value]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td>{value}</td>
                  </tr>
                ))}
                <tr className="total">
                  <td>1인 판매가</td>
                  <td>₩5,940,000</td>
                </tr>
              </tbody>
            </table>
            <p className="note">
              유류할증료는 매월 바뀌며 발권일 기준으로 다시 산정됩니다. 본 상품은
              확정 상품이 아니며, 실시간 좌석과 객실을 확인한 뒤 예약 가능 여부를
              안내드립니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
