import Photo from "./Photo";

const POINTS = [
  ["고대 문명 체험", "피라미드, 스핑크스, 아부심벨, 왕가의 계곡 등 이집트 대표 유적 방문"],
  ["이색 이동", "아스완에서 룩소르까지 5성급 크루즈로 이동하며 선상 숙박"],
  ["관광과 휴양의 균형", "홍해 후르가다 올인클루시브 리조트에서 이틀 휴식"],
  ["두바이 반일 관광", "경유 대기 시간을 활용해 부르즈 할리파 등 방문"],
];

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="about">
          <div className="reveal">
            <div className="sec-label">ABOUT</div>
            <h2>유적만 보고 끝나는 여행이 아닙니다</h2>
            <p className="lead">
              카이로·아스완·룩소르에서 유적을 보고, 그 사이에 크루즈 3박과 리조트
              2박을 넣어 쉬는 시간을 확보했습니다. 일정이 길어도 덜 지치도록
              짰습니다.
            </p>
            <div className="points">
              {POINTS.map(([title, body], i) => (
                <div key={title}>
                  <b>{i + 1}</b>
                  <p>
                    <strong>{title}</strong> · {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <Photo
            className="ph reveal"
            src="/images/about.jpg"
            alt="이집트 여행 대표 이미지"
            sizes="(max-width: 900px) 100vw, 440px"
          />
        </div>

        <dl className="info reveal">
          <div>
            <dt>여행 기간</dt>
            <dd>9박 12일 (숙박 9박 + 기내 2박)</dd>
          </div>
          <div>
            <dt>출발일</dt>
            <dd>
              3월 중순 · 일요일 출발 <span className="tbd">확정 필요</span>
            </dd>
          </div>
          <div>
            <dt>출발 인원</dt>
            <dd>
              최소 16명 / 최대 24명{" "}
              <small style={{ color: "var(--mute)" }}>(최대 인원은 제안서 기준)</small>
            </dd>
          </div>
          <div>
            <dt>항공</dt>
            <dd>
              국제선 에미레이트항공{" "}
              <small style={{ color: "var(--mute)" }}>(두바이 경유)</small> · 국내선
              이집트항공 2회
            </dd>
          </div>
          <div>
            <dt>숙박</dt>
            <dd>카이로 2박 · 아스완 1박 · 나일강 크루즈 3박 · 룩소르 1박 · 후르가다 2박</dd>
          </div>
          <div>
            <dt>여행 테마</dt>
            <dd>역사 · 문화 · 자연 · 휴양</dd>
          </div>
          <div>
            <dt>가이드</dt>
            <dd>한국인 인솔자 동행 + 현지 한국어 가이드 또는 현지 전문 가이드</dd>
          </div>
          <div>
            <dt>현지 차량</dt>
            <dd>28인승 프리미엄 우등버스</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
