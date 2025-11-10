import React, { useState } from 'react'

const ProgressBar = () => {
    const [progress, setProgress] = useState(0);

    const progressBar = (e) => {
        const totalWidth = e.target.clientWidth;
        const clickX = e.nativeEvent.offsetX;
        const percent = Math.round((clickX / totalWidth) * 100)

        setProgress(percent);
    }

    return (
        <div className='flex flex-col items-center justify-center h-screen bg-gray-100'>
            <div
                onClick={progressBar}
                className='w-96 h-6 bg-gray-300 rounded-full cursor-pointer overflow-hidden'
            >
                <div
                    className='h-full bg-teal-600 transition-all duration-300 '
                    style={{ width: `${progress}%` }}
                >

                </div>

            </div>
            <p className='mt-4 text-lg font-semibold'>{progress}%</p>
        </div>
    )
}

export default ProgressBar
