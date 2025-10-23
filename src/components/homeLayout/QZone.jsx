import React from 'react';
import swimming from '../../assets/swimming.png'
import classPng from '../../assets/class.png';
import playgroundPng from '../../assets/playground.png';
const QZone = () => {
    return (
        <div className='bg-base-300 py-4 px-1 mt-4'>
            <p className="text-primary font-semibold text-xl px-2 mb-2">QZone</p>
            <div className='flex flex-col items-center justify-center'>
                <img src={swimming} alt="" />
                <img src={classPng} alt="" />
                <img src={playgroundPng} alt="" />
            </div>
        </div>
    );
};

export default QZone;