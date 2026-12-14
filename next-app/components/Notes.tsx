const NOTES = [
  ["여권 유효기간", "출발일 기준 여권 유효기간이 6개월 이상 남아 있어야 합니다."],
  ["확정 상품 아님", "실시간 항공 좌석과 객실을 확인한 뒤 예약 가능 여부를 안내드립니다."],
  ["싱글룸", "1인 객실 사용 시 추가 요금이 발생하며, 금액은 별도 문의 바랍니다."],
  ["일정 변경 가능", "항공 스케줄과 현지 사정에 따라 일정 순서와 시간이 조정될 수 있습니다. 펠루카 세일링은 기상에 따라 취소될 수 있습니다."],
  ["새벽 일정", "5일차 아부심벨 투어는 04:00 출발입니다. 7일차 열기구(선택)도 04:00에 시작합니다."],
  ["수하물", "이집트항공 국내선 2회는 위탁수하물 23kg 기준입니다."],
];

export default function Notes() {
  return (
    <section id="notes">
      <div className="wrap">
        <div className="sec-label">WHAT TO KNOW</div>
        <h2>예약 전 확인해 주세요</h2>
        <div className="notes">
          {NOTES.map(([title, body], i) => (
            <div className="ncard" key={title}>
              <b>{String(i + 1).padStart(2, "0")}</b>
              <h4>{title}</h4>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
