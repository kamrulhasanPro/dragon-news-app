import React from 'react';

const Spinner = () => {
    return (
        <div className={`flex items-center justify-center h-screen`}>
            <span className="loading loading-spinner loading-xl"></span>
        </div>
    );
};

export default Spinner;