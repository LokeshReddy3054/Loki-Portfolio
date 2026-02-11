import React from 'react';

const DeviceMockup = ({ image, children, notch = true }) => {
    return (
        <div className="relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-xl">
            <div className="w-[148px] h-[18px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute z-20"></div>
            <div className="h-[32px] w-[3px] bg-gray-800 absolute -start-[17px] top-[72px] rounded-s-lg"></div>
            <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[124px] rounded-s-lg"></div>
            <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[178px] rounded-s-lg"></div>
            <div className="h-[64px] w-[3px] bg-gray-800 absolute -end-[17px] top-[142px] rounded-e-lg"></div>

            <div className="rounded-[2rem] overflow-hidden w-full h-full bg-black relative">
                {image ? (
                    <img src={image} className="w-full h-full object-cover" alt="App Screen" />
                ) : children ? (
                    children
                ) : (
                    <div className="w-full h-full bg-[#111] flex items-center justify-center text-gray-500 font-tech">
                        NO PREVIEW
                    </div>
                )}

                {/* Reflection/Glare Effect */}
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/10 to-transparent pointer-events-none" />
            </div>
        </div>
    );
};

export default DeviceMockup;
