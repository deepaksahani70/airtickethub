"use client";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { RiArrowLeftRightLine, RiArrowRightLine, RiFlightLandLine, RiFlightTakeoffLine, } from "react-icons/ri";
import Button from "../../common/Button/Button";
import PassengerSelector, { DEFAULT_TRAVELLERS, } from "../../common/PassengerSelector/PassengerSelector";
import airports from "../../../../lib/constants/airports.json";
import { startOfToday, toISODate } from "../../../../lib/utils/dateHelpers";
import LocationSearch from "../Locationsearch/Locationsearch";
import MultiCityLegs from "../MultiCityLegs/MultiCityLegs";
import TravelDatePicker from "../Traveldatepicker/Traveldatepicker";
import styles from "./Flightsearchform.module.css";

const TRIP_TYPES = [
    { id: "oneway", label: "One Way" },
    { id: "roundtrip", label: "Round Trip" },
    { id: "multicity", label: "Multi City" },
];

const findAirport = (code) =>
    airports.find((airport) => airport.code === code) ?? null;

// true only in the browser -> avoids server/client date mismatch on first render
const subscribe = () => () => { };
const useIsClient = () =>
    useSyncExternalStore(
        subscribe,
        () => true,
        () => false
    );

const FlightSearchForm = () => {
    const router = useRouter();

    const [tripType, setTripType] = useState("oneway");
    const [from, setFrom] = useState(() => findAirport("DEL"));
    const [to, setTo] = useState(() => findAirport("BOM"));
    const [departDate, setDepartDate] = useState(null);
    const [returnDate, setReturnDate] = useState(null);
    const [travellers, setTravellers] = useState(DEFAULT_TRAVELLERS);
    const [legs, setLegs] = useState(() => [
        { id: "leg-1", from: findAirport("DEL"), to: findAirport("BOM"), date: null },
        { id: "leg-2", from: findAirport("BOM"), to: null, date: null },
    ]);
    const [error, setError] = useState("");

    const fromRef = useRef(null);
    const toRef = useRef(null);
    const departRef = useRef(null);
    const returnRef = useRef(null);
    const travellersRef = useRef(null);
    const searchRef = useRef(null);

    const isClient = useIsClient();
    const today = useMemo(() => (isClient ? startOfToday() : null), [isClient]);
    // departure defaults to today until the user picks a date
    const depart = departDate ?? today;

    /* -------- auto focus flow: From > To > Departure > Return > Passenger > Search ---------- */

    const handleFromSelect = (airport) => {
        setFrom(airport);
        setError("");
        toRef.current?.focus();
    };

    const handleToSelect = (airport) => {
        setTo(airport);
        setError("");
        departRef.current?.open();
    };

    const handleDepartChange = (date) => {
        setDepartDate(date);
        setError("");
        if (returnDate && returnDate < date) setReturnDate(null);
        if (tripType === "roundtrip") returnRef.current?.open();
        else travellersRef.current?.open();
    };

    const handleReturnChange = (date) => {
        setReturnDate(date);
        setError("");
        travellersRef.current?.open();
    };

    const swapCities = () => {
        setFrom(to);
        setTo(from);
        setError("");
    };

    const changeTripType = (type) => {
        setTripType(type);
        console.log(type, "type");
        setError("");
    };

    /* ---------- submit ---------- */

    const handleSubmit = (event) => {
        event.preventDefault();
        setError("");
        const params = new URLSearchParams();
        params.set("trip", tripType);

        if (tripType === "multicity") {
            if (legs.some((leg) => !leg.from || !leg.to || !leg.date)) {
                setError("Please add From, To and a date for every flight.");
                return;
            }
            if (legs.some((leg) => leg.from.code === leg.to.code)) {
                setError("From and To cities can't be the same.");
                return;
            }
            params.set(
                "legs",
                legs
                    .map(
                        (leg) =>
                            `${leg.from.code}-${leg.to.code}-${toISODate(leg.date)}`
                    )
                    .join(",")
            );
        } else {
            if (!from || !to) {
                setError("Please select both From and To cities.");
                return;
            }
            if (from.code === to.code) {
                setError("From and To cities can't be the same.");
                return;
            }
            if (!depart) {
                setError("Please select a departure date.");
                return;
            }
            if (tripType === "roundtrip" && !returnDate) {
                setError("Please select a return date.");
                returnRef.current?.open();
                return;
            }

            params.set("from", from.code);
            params.set("to", to.code);
            params.set("depart", toISODate(depart));
            if (tripType === "roundtrip") {
                params.set("return", toISODate(returnDate));
            }
        }

        params.set("adults", String(travellers.adults));
        params.set("children", String(travellers.children));
        params.set("infants", String(travellers.infants));
        params.set("cabin", travellers.cabin);
        router.push(`/flights/search?${params.toString()}`);
    };

    /* ---------- shared pieces ---------- */
    const travellerField = (
        <PassengerSelector
            ref={travellersRef}
            value={travellers}
            onChange={setTravellers}
            onDone={() => searchRef.current?.focus()}
        />
    );

    const searchButton = (
        <Button
            ref={searchRef}
            type="submit"
            variant="orange"
            size="large"
            fullWidth
            icon={<RiArrowRightLine />}
        >
            Search Flights
        </Button>
    );

    return (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.tripTabs} role="radiogroup" aria-label="Trip type">
                {TRIP_TYPES.map((type) => (
                    <button
                        key={type.id}
                        type="button"
                        role="radio"
                        aria-checked={tripType === type.id}
                        className={`${styles.tripTab} ${tripType === type.id ? styles.tripTabActive : ""}`}
                        onClick={() => changeTripType(type.id)}
                    >
                        {type.label}
                    </button>
                ))}
            </div>

            {tripType === "multicity" ? (
                <>
                    <MultiCityLegs
                        legs={legs}
                        setLegs={setLegs}
                        minDate={today}
                        onComplete={() => travellersRef.current?.open()}
                    />
                    <div className={styles.multiFooter}>
                        {travellerField}
                        <div className={styles.submit}>{searchButton}</div>
                    </div>
                </>
            ) : (
                <div className={styles.row}>
                    <div className={styles.route}>
                        <LocationSearch
                            ref={fromRef}
                            id="flight-from"
                            label="From"
                            icon={<RiFlightTakeoffLine />}
                            value={from}
                            excludeCode={to?.code}
                            onSelect={handleFromSelect}
                        />
                        <button
                            type="button"
                            className={styles.swap}
                            onClick={swapCities}
                            aria-label="Swap From and To cities"
                        >
                            <RiArrowLeftRightLine />
                        </button>
                        <LocationSearch
                            ref={toRef}
                            id="flight-to"
                            label="To"
                            icon={<RiFlightLandLine />}
                            value={to}
                            excludeCode={from?.code}
                            onSelect={handleToSelect}
                        />
                    </div>

                    <TravelDatePicker
                        ref={departRef}
                        id="flight-depart"
                        label="Departure"
                        value={depart}
                        minDate={today}
                        rangeStart={depart}
                        rangeEnd={tripType === "roundtrip" ? returnDate : null}
                        onChange={handleDepartChange}
                    />

                    <TravelDatePicker
                        ref={returnRef}
                        id="flight-return"
                        label="Return"
                        value={tripType === "roundtrip" ? returnDate : null}
                        minDate={depart ?? today}
                        rangeStart={depart}
                        rangeEnd={tripType === "roundtrip" ? returnDate : null}
                        placeholder="Add return date"
                        emptyHint="Save more on round trips"
                        muted={tripType !== "roundtrip"}
                        align="right"
                        onOpen={() => setTripType("roundtrip")}
                        onChange={handleReturnChange}
                    />

                    {travellerField}
                    <div className={styles.submit}>{searchButton}</div>
                </div>
            )}

            {error && (
                <p className={styles.error} role="alert">
                    {error}
                </p>
            )}
        </form>
    );
};

export default FlightSearchForm;