import Image from "next/image";
import data from "@/data/itinerary.json";
import Photo from "./Photo";

type Row = { time: string; text: string; tag?: string; note?: string };
type Day = {
  day: string;
  route: string;
  title: string;
  image: string;
  open: boolean;
  badge?: string;
  stay?: string;
  schedule: Row[];
};

export default function Itinerary() {
  return (
    <section id="itinerary">
      <div className="wrap">
        <div className="sec-label">ITINERARY</div>
        <h2>일자별 여행 일정</h2>
        <p className="lead">
          각 일차를 누르면 시간대별 세부 일정이 펼쳐집니다. 항공 스케줄은 현지
          사정에 따라 바뀔 수 있습니다.
        </p>
        <div className="itin">
          <aside className="mapbox">
            <Image
              src={data.mapImage}
              alt="이집트 이동 경로 지도"
              width={846}
              height={857}
              sizes="(max-width: 900px) 340px, 312px"
              style={{ height: "auto" }}
            />
            <ol>
              {data.legend.map((item) => (
                <li key={item.days}>
                  <b>{item.days}</b>
                  {item.place}
                </li>
              ))}
            </ol>
          </aside>
          <div>
            {(data.days as Day[]).map((d) => (
              <details className="day" key={d.day} open={d.open}>
                <summary>
                  <Photo className="dthumb" src={d.image} alt="" sizes="92px" />
                  <div className="dhead">
                    <span className="dnum">{d.day}</span>
                    <span className="droute">{d.route}</span>
                    <strong>
                      {d.title}
                      {d.badge && (
                        <>
                          {" "}
                          <span className="dtags">
                            <i>{d.badge}</i>
                          </span>
                        </>
                      )}
                    </strong>
                  </div>
                  <span className="chev">＋</span>
                </summary>
                <ul className="tl">
                  {d.schedule.map((row, i) => (
                    <li key={i}>
                      <b>{row.time || " "}</b>
                      <span>
                        {row.tag && (
                          <>
                            <em>{row.tag}</em>{" "}
                          </>
                        )}
                        {row.text}
                        {row.note && (
                          <>
                            {" "}
                            <small>{row.note}</small>
                          </>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                {d.stay && (
                  <p className="stay">
                    <b>숙박</b> {d.stay}
                  </p>
                )}
              </details>
            ))}
          </div>
        </div>
        <div className="flights">
          {data.flights.map((card) => (
            <div className="fcard" key={card.title}>
              <h4>{card.title}</h4>
              <p>
                {card.lines.map((line) => (
                  <span key={line} style={{ display: "block" }}>
                    {line}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
