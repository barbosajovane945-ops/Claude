import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

// Ep. 1 "O caderno aberto": prévia visual, sem narração.
// Coordenadas no viewBox 1000x1700, estilo E (cartoon limpo, contorno grosso).

const K = {
	contorno: '#141414',
	traco: 6,
	pele: '#f5b98f',
	cabelo: '#241812',
	camisa: '#2a9d8f',
	avental: '#ffffff',
	calca: '#264653',
	sapato: '#111111',
	balcao: '#6b3f22',
	balcaoTop: '#a0622f',
	vitrine: '#fef3c7',
	pao: '#e09f3e',
	luz: '#fffbeb',
	amiga: '#e76f51',
	amigaCabelo: '#3d1f14',
};

// Limites de cada plano, em quadros (30 fps).
const PLANO = [
	{ini: 0, fim: 90, texto: 'O CADERNO FECHADO HÁ TRÊS ANOS.', destaque: 'TRÊS ANOS'},
	{ini: 90, fim: 360, texto: 'ATENDE. EMBALA. COBRA.', destaque: 'COBRA'},
	{ini: 360, fim: 600, texto: 'UM BOLO. ELA DISSE QUE SIM.', destaque: 'SIM'},
	{ini: 600, fim: 900, texto: 'R$ 100. O CADERNO ABERTO.', destaque: 'R$ 100'},
	{ini: 900, fim: 1140, texto: 'VOCÊ VAI TENTAR?', destaque: 'TENTAR'},
	{ini: 1140, fim: 1350, texto: '', destaque: ''},
];

const plano = (f: number) => PLANO.findIndex((p) => f >= p.ini && f < p.fim);

const figura = (x: number, y: number, s: number, f: number, caderno: 'bolso' | 'mao' | 'mesa', piscar: boolean) => {
	const sobe = Math.sin(f / 9) * 4;
	const olho = piscar && f % 110 < 5 ? 0.1 : 1;
	return `
	<g transform="translate(${x},${y + sobe}) scale(${s})">
		<path d="M-30 1260 L-40 1490 Q-40 1505 -20 1505 L14 1505 Q26 1505 26 1490 L32 1260 Z" fill="${K.calca}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
		<path d="M48 1260 L56 1490 Q58 1505 72 1505 L106 1505 Q120 1505 118 1490 L110 1260 Z" fill="${K.calca}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
		<path d="M-48 1490 Q-50 1520 -20 1522 L26 1522 Q36 1520 36 1500 Z" fill="${K.sapato}"/>
		<path d="M46 1500 Q46 1522 60 1522 L112 1522 Q130 1520 126 1490 Z" fill="${K.sapato}"/>
		<path d="M-100 760 Q0 730 100 760 L122 1000 Q120 1080 100 1120 L-98 1120 Q-120 1080 -122 1000 Z" fill="${K.camisa}" stroke="${K.contorno}" stroke-width="${K.traco}" stroke-linejoin="round"/>
		<path d="M-60 900 L60 900 L72 1120 L-72 1120 Z" fill="${K.avental}" stroke="${K.contorno}" stroke-width="${K.traco}" stroke-linejoin="round"/>
		<path d="M-100 790 Q-140 860 -138 980 Q-136 1040 -114 1060" fill="none" stroke="${K.pele}" stroke-width="58" stroke-linecap="round"/>
		<path d="M-100 790 Q-140 860 -138 980 Q-136 1040 -114 1060" fill="none" stroke="${K.contorno}" stroke-width="${K.traco}" stroke-linecap="round"/>
		${caderno === 'bolso'
			? `<rect x="-44" y="930" width="92" height="66" rx="8" fill="#7c4a2d" stroke="${K.contorno}" stroke-width="${K.traco}"/>`
			: ''}
		<path d="M100 790 Q140 860 130 940 Q126 970 114 980" fill="none" stroke="${K.pele}" stroke-width="58" stroke-linecap="round"/>
		<path d="M100 790 Q140 860 130 940 Q126 970 114 980" fill="none" stroke="${K.contorno}" stroke-width="${K.traco}" stroke-linecap="round"/>
		${caderno === 'mao'
			? `<rect x="60" y="930" width="150" height="112" rx="10" fill="#7c4a2d" stroke="${K.contorno}" stroke-width="${K.traco}"/>
			   <rect x="70" y="940" width="130" height="92" rx="4" fill="${K.luz}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
			   <line x1="135" y1="940" x2="135" y2="1032" stroke="${K.contorno}" stroke-width="${K.traco}"/>
			   <circle cx="106" cy="990" r="30" fill="${K.pele}" stroke="${K.contorno}" stroke-width="${K.traco}"/>`
			: ''}
		<rect x="-30" y="700" width="60" height="70" fill="${K.pele}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
		<ellipse cx="0" cy="600" rx="118" ry="128" fill="${K.pele}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
		<path d="M-120 600 Q-130 470 0 468 Q130 470 120 600 Q100 520 30 528 Q-30 520 -60 548 Q-90 560 -120 600 Z" fill="${K.cabelo}" stroke="${K.contorno}" stroke-width="${K.traco}" stroke-linejoin="round"/>
		<path d="M-60 548 Q-44 532 -22 546" fill="none" stroke="${K.cabelo}" stroke-width="10" stroke-linecap="round"/>
		<path d="M22 546 Q44 532 60 548" fill="none" stroke="${K.cabelo}" stroke-width="10" stroke-linecap="round"/>
		<ellipse cx="-38" cy="606" rx="14" ry="${18 * olho}" fill="#1a1a1a"/>
		<ellipse cx="38" cy="606" rx="14" ry="${18 * olho}" fill="#1a1a1a"/>
		<circle cx="-33" cy="599" r="5" fill="#ffffff"/>
		<circle cx="43" cy="599" r="5" fill="#ffffff"/>
		<path d="M-30 668 Q0 684 30 668" fill="none" stroke="#1a1a1a" stroke-width="7" stroke-linecap="round"/>
	</g>`;
};

// Amiga na porta da cozinha (plano 5). Silhueta simples, sem muitos detalhes.
const amiga = (f: number, visivel: boolean) => {
	if (!visivel) return '';
	const entra = Math.min(1, Math.max(0, (f - 900) / 30));
	const x = 860 + (1 - entra) * 120;
	return `
	<g transform="translate(${x},0)">
		<rect x="-80" y="700" width="160" height="500" rx="20" fill="${K.amiga}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
		<circle cx="0" cy="600" r="82" fill="${K.pele}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
		<path d="M-86 600 Q-90 510 0 508 Q90 510 86 600 Q70 548 0 550 Q-70 548 -86 600 Z" fill="${K.amigaCabelo}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
		<path d="M-30 580 Q-22 572 -12 580" fill="none" stroke="#1a1a1a" stroke-width="5" stroke-linecap="round"/>
		<path d="M12 580 Q22 572 30 580" fill="none" stroke="#1a1a1a" stroke-width="5" stroke-linecap="round"/>
		<path d="M-22 642 Q0 630 22 642" fill="none" stroke="#1a1a1a" stroke-width="5" stroke-linecap="round"/>
	</g>`;
};

const cenario = (f: number, p: number) => {
	const noite = p >= 3 && p <= 3;
	const fundoA = noite ? '#23304a' : '#ffb703';
	const fundoB = noite ? '#0f1726' : '#fb8500';
	const forno = p === 5 ? Math.min(1, (f - 1140) / 60) : 0;
	return `
	<defs>
		<linearGradient id="fundo" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stop-color="${fundoA}"/>
			<stop offset="1" stop-color="${fundoB}"/>
		</linearGradient>
	</defs>
	<rect x="0" y="0" width="1000" height="1700" fill="url(#fundo)"/>
	<rect x="110" y="210" width="780" height="420" rx="16" fill="${K.vitrine}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
	<rect x="150" y="440" width="700" height="18" fill="#6b4226" stroke="${K.contorno}" stroke-width="${K.traco}"/>
	<ellipse cx="240" cy="418" rx="54" ry="34" fill="${K.pao}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
	<ellipse cx="380" cy="418" rx="54" ry="34" fill="${K.pao}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
	<ellipse cx="520" cy="418" rx="54" ry="34" fill="${K.pao}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
	<ellipse cx="660" cy="418" rx="54" ry="34" fill="${K.pao}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
	<rect x="60" y="1090" width="880" height="170" fill="${K.balcao}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
	<rect x="60" y="1066" width="880" height="36" fill="${K.balcaoTop}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
	<rect x="740" y="1000" width="200" height="66" fill="#ffffff" stroke="${K.contorno}" stroke-width="${K.traco}"/>
	<path d="M740 1000 L840 1040 L940 1000" fill="none" stroke="${K.contorno}" stroke-width="${K.traco}"/>
	<rect x="0" y="1260" width="1000" height="440" fill="${K.balcao}" opacity="0.7"/>
	${forno > 0
		? `<rect x="60" y="1290" width="200" height="150" rx="10" fill="#3d2b1f" stroke="${K.contorno}" stroke-width="${K.traco}"/>
		   <rect x="90" y="1330" width="140" height="80" rx="6" fill="#ff7b00" opacity="${forno}"/>
		   <ellipse cx="160" cy="1370" rx="180" ry="120" fill="#ff7b00" opacity="${0.15 * forno}"/>`
		: ''}
	${p === 3 ? `<rect x="180" y="1000" width="520" height="90" rx="10" fill="#4a3322" stroke="${K.contorno}" stroke-width="${K.traco}"/>` : ''}`;
};

const legenda = (f: number, p: number) => {
	const plan = PLANO[p];
	if (!plan || !plan.texto) return '';
	const t = Math.min(1, (f - plan.ini) / 10);
	return `
	<g opacity="${t}">
		<rect x="70" y="1560" width="860" height="120" rx="18" fill="#000" opacity="0.6"/>
		<text x="500" y="1622" text-anchor="middle" dominant-baseline="middle" font-family="Arial, Helvetica, sans-serif" font-size="${plan.texto.length > 22 ? 44 : 58}" font-weight="900" fill="#ffffff">${plan.texto}</text>
	</g>`;
};

const votacao = (f: number) => {
	if (f < 1200) return '';
	const t = Math.min(1, (f - 1200) / 20);
	return `
	<g opacity="${t}">
		<rect x="70" y="520" width="860" height="720" rx="28" fill="#fffbeb" stroke="${K.contorno}" stroke-width="${K.traco}"/>
		<text x="500" y="610" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="44" font-weight="900" fill="#141414">A RECEITA SAIU, COM UM PROBLEMA.</text>
		<text x="500" y="670" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="44" font-weight="900" fill="#141414">E AGORA?</text>
		<rect x="110" y="740" width="350" height="180" rx="22" fill="${K.camisa}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
		<text x="285" y="838" text-anchor="middle" dominant-baseline="middle" font-family="Arial, Helvetica, sans-serif" font-size="54" font-weight="900" fill="#ffffff">TESTAR</text>
		<rect x="540" y="740" width="350" height="180" rx="22" fill="${K.amiga}" stroke="${K.contorno}" stroke-width="${K.traco}"/>
		<text x="715" y="838" text-anchor="middle" dominant-baseline="middle" font-family="Arial, Helvetica, sans-serif" font-size="54" font-weight="900" fill="#ffffff">GUARDAR</text>
		<text x="500" y="1020" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="36" font-weight="700" fill="#141414">Vocês escolhem o que a Dani faz amanhã.</text>
	</g>`;
};

const hud = () => `
	<text x="70" y="120" font-family="Arial, Helvetica, sans-serif" font-size="46" font-weight="900" fill="#ffffff">DIA 1 DE 15</text>
	<rect x="70" y="142" width="860" height="18" rx="9" fill="#ffffff" opacity="0.3"/>
	<rect x="70" y="142" width="${860 / 15}" height="18" rx="9" fill="#ffd166"/>`;

export const Ep01: React.FC = () => {
	const f = useCurrentFrame();
	const p = plano(f) < 0 ? PLANO.length - 1 : plano(f);
	const caderno: 'bolso' | 'mao' | 'mesa' = p === 0 ? 'bolso' : p <= 2 ? 'mao' : 'mesa';
	const figX = p === 4 ? 360 : p === 3 ? 440 : 500;
	const figS = p === 5 ? 1.0 : 1.0;
	const piscar = true;

	const svg = `
	<svg viewBox="0 0 1000 1700" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
		${cenario(f, p)}
		${amiga(f, p >= 4)}
		${figura(figX, 0, figS, f, caderno, piscar)}
		${p === 3 ? `<rect x="270" y="1020" width="200" height="60" rx="6" fill="#dff7e6" stroke="${K.contorno}" stroke-width="4"/><text x="370" y="1062" text-anchor="middle" font-family="Arial" font-size="34" font-weight="900" fill="#1b5e20">R$ 100</text>` : ''}
		${legenda(f, p)}
		${votacao(f)}
		${hud()}
	</svg>`;

	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			<div style={{width: '100%', height: '100%'}} dangerouslySetInnerHTML={{__html: svg}} />
		</AbsoluteFill>
	);
};
