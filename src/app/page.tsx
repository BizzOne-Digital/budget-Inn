import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Pictures } from "@/components/Pictures";
import { Review } from "@/components/Review";
import { amenities, directionsUrl, mapEmbedUrl, motel } from "@/data/motel";

export default function HomePage() {
  return (
    <main className="board">
      <div className="sheet">
        <div className="ruled">
          <section className="cell brand" aria-label="Budget Inn telephone">
            <h1 className="logo">
              <Image
                src="/images/budget-inn-logo.svg"
                alt="Budget Inn"
                width={1472}
                height={746}
                loading="eager"
                unoptimized
              />
            </h1>
            <div>
              <p className="tel-label">Telephone No#</p>
              <a className="tel" href={motel.phoneHref}>
                {motel.phone}
              </a>
            </div>
          </section>

          <section className="cell address" aria-labelledby="address-title">
            <div className="address-text">
              <h2 id="address-title">Address with GPS</h2>
              <address>
                <span>{motel.name}</span>
                <span>{motel.street}</span>
                <span>{motel.city}</span>
                <span>
                  {motel.region} {motel.postalCode}
                </span>
              </address>
              <p className="gps">
                GPS {motel.latitude}, &minus;{Math.abs(motel.longitude)}
              </p>
              <a className="btn" href={directionsUrl} target="_blank" rel="noopener">
                <Icon name="pin" />
                Start GPS directions
              </a>
            </div>
            <div className="map">
              <iframe
                title="Map showing Budget Inn at 2240 West Main Street, Waynesboro, Virginia"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </section>

          <section className="cell amenities" aria-labelledby="amenities-title">
            <h2 id="amenities-title">Motel Amenities</h2>
            <ul>
              {amenities.map((lines) => (
                <li key={lines[0]}>
                  <span>
                    {lines.map((line) => (
                      <span key={line} className="line">
                        {line}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <Pictures />
          <Review />
        </div>
      </div>
    </main>
  );
}
