import { Fragment } from "react";
import dubai from "@/data/dubai.json";
import highlights from "@/data/highlights.json";
import Photo from "./Photo";

export default function Highlights() {
  return (
    <section id="highlight" className="cream">
      <div className="wrap">
        <div className="sec-label">HIGHLIGHT</div>
        <h2>이 여행에서 꼭 경험할 4가지</h2>
        {highlights.map((item) => (
          <article className="hl reveal" key={item.no}>
            <div className="hltext">
              <span className="hlno">{item.no}</span>
              <h3>
                {item.title.map((line, i) => (
                  <Fragment key={line}>
                    {i > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </h3>
              <p>{item.body}</p>
            </div>
            <div className="hlimgs">
              {item.images.map((src, i) => (
                <Photo
                  key={src}
                  className="ph"
                  src={src}
                  alt={`${item.title.join(" ")} 사진 ${i + 1}`}
                  sizes="(max-width: 900px) 60vw, 380px"
                />
              ))}
            </div>
          </article>
        ))}
        <div className="reveal" style={{ marginTop: 56 }}>
          <span className="hlno">BONUS</span>
          <h3>경유지 두바이 반일 관광</h3>
          <p style={{ color: "#4f4740" }}>
            15시간 50분의 경유 대기 시간 동안 두바이의 옛 거리와 현대 도심을 함께
            둘러봅니다. 부르즈 할리파 전망대 입장이 포함됩니다.
          </p>
          <div className="dubai">
            {dubai.map((item) => (
              <figure key={item.caption}>
                <Photo
                  className="ph"
                  src={item.image}
                  alt={item.caption}
                  sizes="(max-width: 900px) 50vw, 270px"
                />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
