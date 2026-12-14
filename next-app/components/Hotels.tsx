import hotels from "@/data/hotels.json";
import Photo from "./Photo";

export default function Hotels() {
  return (
    <section id="hotel" className="cream">
      <div className="wrap">
        <div className="sec-label">HOTEL &amp; CRUISE</div>
        <h2>숙소 · 크루즈 · 리조트</h2>
        <p className="lead">
          2인 1실 기준입니다. 표기된 숙소 또는 동급으로 배정되며, 싱글룸 사용은
          별도 문의 바랍니다.
        </p>
        <div className="hotels">
          {hotels.map((hotel) => (
            <div className="hotel" key={hotel.name}>
              {hotel.image ? (
                <Photo
                  className="hph"
                  src={hotel.image}
                  alt={hotel.name}
                  sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 360px"
                />
              ) : (
                <div className="hph none">이미지 준비 중</div>
              )}
              <div className="hbody">
                <span className="hcity">{hotel.city}</span>
                <strong>{hotel.name}</strong>
                <small>{hotel.detail}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
