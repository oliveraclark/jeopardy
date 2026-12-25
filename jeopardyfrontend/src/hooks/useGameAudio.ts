import { useCallback, useEffect, useRef, useState } from 'react';

const audioAssets = {
    laughTrack: `${process.env.PUBLIC_URL}/assets/soundboard/laughtrack-1.mp3`,
    correct: `${process.env.PUBLIC_URL}/assets/soundboard/correct.mp3`,
    incorrect: `${process.env.PUBLIC_URL}/assets/soundboard/incorrect.mp3`,
    ohno: `${process.env.PUBLIC_URL}/assets/soundboard/ohno.mp3`,
    fah: `${process.env.PUBLIC_URL}/assets/soundboard/fah.mp3`,
    boom: `${process.env.PUBLIC_URL}/assets/soundboard/boom.mp3`

} as const;

export type GameAudioId = keyof typeof audioAssets;

type AudioBuffers = Partial<Record<GameAudioId, AudioBuffer>>;

export function isGameAudioId(audioId: string): audioId is GameAudioId {
    return Object.prototype.hasOwnProperty.call(audioAssets, audioId);
}

export function useGameAudio() {
    const audioContextRef = useRef<AudioContext | null>(null);
    const audioBuffersRef = useRef<AudioBuffers>({});
    const audioEnabledRef = useRef(false);
    const [isAudioEnabled, setIsAudioEnabled] = useState(false);
    const [isEnablingAudio, setIsEnablingAudio] = useState(false);
    const [audioError, setAudioError] = useState<string | null>(null);

    const loadAudioBuffer = useCallback(async (
        audioId: GameAudioId,
        audioContext: AudioContext
    ) => {
        const cachedBuffer = audioBuffersRef.current[audioId];
        if (cachedBuffer) return cachedBuffer;

        const response = await fetch(audioAssets[audioId]);
        if (!response.ok) {
            throw new Error(`Failed to load audio "${audioId}": ${response.status}`);
        }

        const audioData = await response.arrayBuffer();
        const audioBuffer = await audioContext.decodeAudioData(audioData);
        audioBuffersRef.current[audioId] = audioBuffer;
        return audioBuffer;
    }, []);

    const enableAudio = useCallback(async () => {
        setIsEnablingAudio(true);
        setAudioError(null);

        try {
            const audioContext = audioContextRef.current ?? new AudioContext();
            audioContextRef.current = audioContext;

            await audioContext.resume();

            const audioIds = Object.keys(audioAssets) as GameAudioId[];
            await Promise.all(
                audioIds.map(audioId => loadAudioBuffer(audioId, audioContext))
            );

            audioEnabledRef.current = true;
            setIsAudioEnabled(true);
        } catch (error) {
            console.error('Failed to enable game audio:', error);
            setAudioError('Could not enable audio. Tap to try again.');
        } finally {
            setIsEnablingAudio(false);
        }
    }, [loadAudioBuffer]);

    const playAudio = useCallback(async (audioId: GameAudioId) => {
        const audioContext = audioContextRef.current;
        if (!audioContext || !audioEnabledRef.current) {
            throw new Error('Audio has not been enabled on this device.');
        }

        await audioContext.resume();
        const audioBuffer = await loadAudioBuffer(audioId, audioContext);
        const source = audioContext.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioContext.destination);
        source.start();
    }, [loadAudioBuffer]);

    useEffect(() => () => {
        const audioContext = audioContextRef.current;
        if (audioContext && audioContext.state !== 'closed') {
            void audioContext.close().catch(error => {
                console.error('Failed to close game audio context:', error);
            });
        }
    }, []);

    return {
        audioError,
        enableAudio,
        isAudioEnabled,
        isEnablingAudio,
        playAudio
    };
}
