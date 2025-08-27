import React from 'react';

const EmailButton = ({ onClick }) => {
    return (
        <div>
            <a
                href="mailto:mail@htmlacademy.ru?subject=Вопрос&body=Привет!"
                className="btn btn-primary"
                onClick={onClick}
            >
                Email me
            </a>
        </div>
    );
};

export default EmailButton;