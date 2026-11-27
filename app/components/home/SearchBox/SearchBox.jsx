import FlightSearchForm from "../../search/Flightsearchform/Flightsearchform";
import SearchTabs from "../../search/SearchTabs/SearchTabs";
import styles from "./SearchBox.module.css";


const SearchBox = ({ active = "flights", children }) => {
    return (
        <div>
            <SearchTabs active={active} />
            <div className={styles.card}>
                {children ?? <FlightSearchForm />}
            </div>
        </div>
    );
};

export default SearchBox;