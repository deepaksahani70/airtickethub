
"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import {
    RiArmchairLine,
    RiArrowLeftRightLine,
    RiCalendarLine,
    RiFlagLine,
    RiMapPin2Line,
    RiSearchLine,
    RiTicket2Line,
    RiTrainLine,
} from "react-icons/ri";
import Button from "../../common/Button/Button";
import TrainClassSelect from "../../common/TrainClassSelect/TrainClassSelect";
import stations from "../../../../lib/constants/trainStations.json";
import { DEFAULT_TRAIN_CLASS, trainClasses } from "../../../../lib/constants/trainClasses";
import { fromISODate, startOfToday, toISODate } from "../../../../lib/utils/dateHelpers";
import HotelDatePicker from "../Hotels/HotelDatePicker";
import TrainStationSearch from "../TrainStationSearch/TrainStationSearch";
import styles from "./TrainSearchForm.module.css";

const findStation = (code) => stations.find((station) => station.code === code) ?? null;

// true only in the browser -> avoids a server/client date mismatch on first render
const subscribe = () => () => { };
const useIsClient = () =>
    useSyncExternalStore(subscribe, () => true, () => false);

// Fields: From, To, Travel Date, Class
// initial (optional, used on /trains/search to prefill): { from: "NDLS", to: "BCT", date: "2026-11-20", classId: "3A" }
// Pass plain strings (not Date objects) - this component runs on the client.
const TrainSearchForm = ({ initial }) => {
    const router = useRouter();

    const [from, setFrom] = useState(() => findStation(initial?.from ?? "NDLS"));
    const [to, setTo] = useState(() => findStation(initial?.to ?? "BCT"));
    const [dateValue, setDateValue] = useState(() => (initial?.date ? fromISODate(initial.date) : null));
    const [travelClass, setTravelClass] = useState(
        () => trainClasses.find((item) => item.id === initial?.classId) ?? DEFAULT_TRAIN_CLASS
    );
    const [error, setError] = useState("");

    const fromRef = useRef(null);
    const toRef = useRef(null);
    const dateRef = useRef(null);
    const classRef = useRef(null);
    const searchRef = useRef(null);

    const isClient = useIsClient();
    const today = useMemo(() => (isClient ? startOfToday() : null), [isClient]);
    const date = dateValue ?? today; // defaults to today

    /* ---------- auto focus: From > To > Date > Class > Search ---------- */

    const handleFrom = (station) => {
        setFrom(station);
        setError("");
        toRef.current?.focus();
    };

    const handleTo = (station) => {
        setTo(station);
        setError("");
        dateRef.current?.open();
    };

    const handleDate = (picked) => {
        setDateValue(picked);
        setError("");
        classRef.current?.open();
    };

    const swapStations = () => {
        setFrom(to);
        setTo(from);
        setError("");
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setError("");

        if (!from || !to) {
            setError("Please select both From and To stations.");
            (from ? toRef : fromRef).current?.focus();
            return;
        }
        if (from.code === to.code) {
            setError("From and To stations can't be the same.");
            return;
        }
        if (!date) {
            setError("Please select a travel date.");
            return;
        }

        const params = new URLSearchParams({
            from: from.code,
            to: to.code,
            date: toISODate(date),
            class: travelClass.id,
        });

        router.push(`/trains/search?${params.toString()}`);
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.row}>
                <div className={styles.route}>
                    <TrainStationSearch
                        ref={fromRef}
                        id="train-from"
                        label="From"
                        labelIcon={<RiMapPin2Line />}
                        icon={<RiTrainLine />}
                        value={from}
                        excludeCode={to?.code}
                        onSelect={handleFrom}
                    />

                    <button
                        type="button"
                        className={styles.swap}
                        onClick={swapStations}
                        aria-label="Swap From and To stations"
                    >
                        <RiArrowLeftRightLine />
                    </button>

                    <TrainStationSearch
                        ref={toRef}
                        id="train-to"
                        label="To"
                        labelIcon={<RiFlagLine />}
                        icon={<RiTrainLine />}
                        value={to}
                        excludeCode={from?.code}
                        onSelect={handleTo}
                    />
                </div>

                <HotelDatePicker
                    ref={dateRef}
                    id="train-date"
                    label="Travel Date"
                    labelIcon={<RiCalendarLine />}
                    icon={<RiCalendarLine />}
                    value={date}
                    minDate={today}
                    align="right"
                    onChange={handleDate}
                />

                <TrainClassSelect
                    ref={classRef}
                    id="train-class"
                    label="Class"
                    labelIcon={<RiTicket2Line />}
                    icon={<RiArmchairLine />}
                    value={travelClass}
                    onChange={setTravelClass}
                    onDone={() => searchRef.current?.focus()}
                />

                <div className={styles.submit}>
                    <Button
                        ref={searchRef}
                        type="submit"
                        variant="orange"
                        size="large"
                        fullWidth
                        icon={<RiSearchLine />}
                        iconPosition="left"
                    >
                        Search Trains
                    </Button>
                </div>
            </div>

            {error && (
                <p className={styles.error} role="alert">
                    {error}
                </p>
            )}
        </form>
    );
};

export default TrainSearchForm;
