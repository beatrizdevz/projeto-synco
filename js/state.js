export const CONFIG = {
    META: 200
};

export const state = {
    pecas: 75,
    segundosDia: 6000,
    segundosAtivos: 5700,
    status: "produzindo",
    autoProducaoTimer: null
};

export function updateState(key, value) {
    state[key] = value;
}