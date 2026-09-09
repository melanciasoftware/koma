import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

export type GlitchBand = {
    id: number;
    offset: number;
    opacity: number;
    shift: number;
    signal: boolean;
};

const GLITCH_DELAY_MIN = 3_000;
const GLITCH_DELAY_MAX = 30_000;
const GLITCH_BAND_COUNT_MIN = 3;
const GLITCH_BAND_COUNT_MAX = 6;
const GLITCH_BAND_SHIFT_MAX = 8;

const randomGlitchDelay = () => GLITCH_DELAY_MIN + Math.floor(
    Math.random() * (GLITCH_DELAY_MAX - GLITCH_DELAY_MIN + 1),
);

const createGlitchBands = (): GlitchBand[] => {

    const bandCount = GLITCH_BAND_COUNT_MIN + Math.floor(
        Math.random() * (GLITCH_BAND_COUNT_MAX - GLITCH_BAND_COUNT_MIN + 1),
    );

    return Array.from({ length: bandCount }, (_, id) => ({
        id,
        offset: Math.random() * 100,
        opacity: 0.45 + Math.random() * 0.55,
        shift: (Math.random() * 2 - 1) * GLITCH_BAND_SHIFT_MAX,
        signal: Math.random() < 0.5,
    }));

};

export const usePunkGlitch = () => {

    const prefersReducedMotion = ref(false);
    const isGlitching = ref(false);
    const pulseKey = ref(0);
    const bands = ref<GlitchBand[]>([]);
    const canGlitch = computed(() => !prefersReducedMotion.value);

    let glitchTimer: ReturnType<typeof window.setTimeout> | undefined;
    let motionQuery: MediaQueryList | undefined;
    let isMounted = false;

    const clearGlitchTimer = () => {

        if (glitchTimer === undefined) {
            return;
        }

        window.clearTimeout(glitchTimer);
        glitchTimer = undefined;

    };

    const stopGlitchLoop = () => {

        clearGlitchTimer();
        isGlitching.value = false;
        bands.value = [];

    };

    const scheduleGlitch = (delay: number) => {

        clearGlitchTimer();

        if (!isMounted || !canGlitch.value) {
            return;
        }

        glitchTimer = window.setTimeout(() => {

            glitchTimer = undefined;

            if (!isMounted || !canGlitch.value) {
                return;
            }

            bands.value = createGlitchBands();
            isGlitching.value = true;
            pulseKey.value += 1;
            scheduleGlitch(randomGlitchDelay());

        }, delay);

    };

    const restartGlitchLoop = () => {

        stopGlitchLoop();
        scheduleGlitch(randomGlitchDelay());

    };

    const onPulseEnd = () => {

        isGlitching.value = false;
        bands.value = [];

    };

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {

        prefersReducedMotion.value = event.matches;

    };

    watch(canGlitch, restartGlitchLoop, { flush: "sync" });

    onMounted(() => {

        isMounted = true;

        if (typeof window.matchMedia === "function") {
            motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
            prefersReducedMotion.value = motionQuery.matches;
            motionQuery.addEventListener("change", handleMotionPreferenceChange);
        }

        restartGlitchLoop();

    });

    onBeforeUnmount(() => {

        isMounted = false;
        stopGlitchLoop();
        motionQuery?.removeEventListener("change", handleMotionPreferenceChange);

    });

    return {
        bands,
        isGlitching,
        onPulseEnd,
        pulseKey,
    };

};
