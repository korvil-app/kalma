// K-ONECTOR:motor:k-alma — carrega o motor aberto da dona sob demanda (pesos no aparelho)
export const MOTOR={"ia": "K-ALMA", "key": "k-alma", "motor": "MediaPipe Tasks Vision (Pose/Face)", "licenca": "Apache-2.0", "fonte": "google-ai-edge/mediapipe", "uso": "saude/postura/beleza no aparelho", "repo_dona": "kalma", "regra": "arquivo do motor SO na dona; outras IAs so comando/link K-ONECTOR, sem duplicar arquivo inteiro", "pesos": "pesos grandes baixam uma vez no aparelho dele, nao pesam no repo"};
export async function carregarMotor(){return MOTOR}
