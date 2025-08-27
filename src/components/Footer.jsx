import React, { useState } from 'react';
import EmailButton from "./EmailButton.jsx";

const Footer = () => {
    const [showAuthor, setShowAuthor] = useState(false);

    const handleClick = () => {
        setShowAuthor(true);
    };

    return (
        <div>
            <footer className="row align-items-center">
                <div className="offset-2 col-2 btn btn-danger" onClick={handleClick}>
                    <p className="text-center pt-2">Email me</p>
                </div>
                {showAuthor && (
                    <div className="col-6 text-center">
                        <small>Made it: Podhornyi Mykyta</small>
                    </div>
                )}
            </footer>
            <EmailButton onClick={handleClick} />
        </div>
    );
};

export default Footer;
