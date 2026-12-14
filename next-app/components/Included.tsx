import data from "@/data/included.json";
import OptionSlider from "./OptionSlider";

export default function Included() {
  return (
    <section id="include">
      <div className="wrap">
        <div className="sec-label">INCLUDED</div>
        <h2>포함 · 불포함 사항</h2>
        <div className="inc">
          <div className="box okBox">
            <h3>✅ 포함 사항</h3>
            <ul>
              {data.included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="box ex">
            <h3>🚫 불포함 사항</h3>
            <ul>
              {data.excluded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="spots">
          <h3>🎫 입장 포함 관광지 19곳</h3>
          <div className="chips">
            {data.spots.map((spot) => (
              <span key={spot}>{spot}</span>
            ))}
          </div>
        </div>

        <h3
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: "var(--deep)",
            marginTop: 56,
          }}>
          선택관광{" "}
          <small style={{ fontSize: 15, color: "var(--cream)", fontWeight: 500 }}>
            1인 요금 · 현지 신청
          </small>
        </h3>
        <OptionSlider options={data.slideOptions} />
        <div className="opts" style={{ marginTop: 14 }}>
          {data.otherOptions.map((o) => (
            <div className="opt noimg" key={o.name}>
              <div>
                <strong>{o.name}</strong>
                <span>{o.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
