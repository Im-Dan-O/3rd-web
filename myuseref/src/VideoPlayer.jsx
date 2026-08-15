import {useRef} from 'react';

function VideoPlayer(props) {
    const playRef = useRef(null);
    const playVideo = () => {
        playRef.current.play();
    }
    const pauseVideo = () => {
        playRef.current.pause();
    }

    return (
        <div>
            <video ref={playRef} width="640" height="480" controls>
                <source src="/assets/ex.mp4" type="video/mp4" />
            </video>
        <div>
            <button onClick={playVideo}>재생</button>
            <button onClick={pauseVideo}>일시정지</button>
        </div>
        </div>
    );
}

export default VideoPlayer;