import { RiMapPin2Line, RiStarFill } from "react-icons/ri";
import PhotoGallery from "../../details/PhotoGallery/PhotoGallery";
import DetailSection from "../../details/DetailSection/DetailSection";
import styles from "./HotelOverview.module.css";

// Top card of the hotel details page. hotel / description / highlights come from getHotelById()
const HotelOverview = ({ hotel, description, highlights }) => (
    <DetailSection>
        <PhotoGallery images={hotel.images.length ? hotel.images : hotel.image ? [hotel.image] : []} alt={hotel.name} />

        <div className={styles.head}>
            <div>
                <span className={styles.stars} aria-label={`${hotel.stars} star`}>
                    {Array.from({ length: hotel.stars }, (_, i) => (
                        <RiStarFill key={i} size={14} />
                    ))}
                </span>
                <h2 className={styles.name}>{hotel.name}</h2>
                <p className={styles.location}>
                    <RiMapPin2Line size={15} />
                    {hotel.location} - {hotel.distanceFromCenterKm} km from centre
                </p>
            </div>

            <div className={styles.rating}>
                <span className={styles.score}>{hotel.rating.toFixed(1)}</span>
                <span>
                    <strong>{hotel.ratingLabel}</strong>
                    <small>{hotel.reviewsLabel} reviews</small>
                </span>
            </div>
        </div>

        <ul className={styles.highlights}>
            {highlights.map((item) => (
                <li key={item}>{item}</li>
            ))}
        </ul>

        <p className={styles.about}>{description}</p>
    </DetailSection>
);

export default HotelOverview;
