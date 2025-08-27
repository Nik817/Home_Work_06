import {useEffect, useState} from "react";
import {base_url, period} from "../utils/constants.jsx";

const OpeningCrawl = () => {
    const [openingCrawl, setOpeningCrowl] = useState({});

    useEffect(() => {
        const episode = JSON.parse(localStorage.getItem(1))
        if(episode && (Date.now() - episode.time) < period) {
            setOpeningCrowl(episode.payload)
        } else {
            fetch(`https://sw-info-api.herokuapp.com/v1/films/1`)
                .then(response => response.json())
                .then(data => {
                    setOpeningCrowl(data)
                    const info = {
                        payload: data,
                        time: Date.now()
                    };
                    localStorage.setItem(1, JSON.stringify(info));
                })
        }
    }, [])
    return (
        <div>
            <p>Opening Crawl: {openingCrawl}</p>
        </div>
    )
};

export default OpeningCrawl;