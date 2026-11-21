import React from 'react';
import {Composition} from 'remotion';
import {Teste} from './Teste';
import {Ep01} from './Ep01';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="Teste"
				component={Teste}
				durationInFrames={150}
				fps={30}
				width={1080}
				height={1920}
			/>
			<Composition
				id="Ep01"
				component={Ep01}
				durationInFrames={1350}
				fps={30}
				width={1080}
				height={1920}
			/>
		</>
	);
};
