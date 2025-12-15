import React, { useState } from 'react';
import { Config } from '@src/config';
import { useTheme } from '@mui/material';
import { BoxStyled } from './styles';

const MainPage: React.FC = () => {
	const theme = useTheme();
	const [count, setCount] = useState(0);
	const BACKEND_URL = Config.BACKEND_URL;

	return (
		<main style={{ padding: 24 }}>
			<h1>Welcome to Main Page</h1>
			<p data-testid="count">Current count: {count}</p>
			<button onClick={() => setCount((c) => c + 1)}>Increment</button>
			<h1>환경변수 테스트</h1>
			<p>Backend URL: {BACKEND_URL}</p>
			<h1>Emotion Test</h1>
			<BoxStyled>Emotion Styled Component</BoxStyled>
		</main>
	);
};

export default MainPage;
